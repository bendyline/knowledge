import { setTimeout } from 'node:timers/promises';

// A host may ask for a wait of an hour or more. Give up on a longer wait than
// this, so one limited host cannot use up the time of a whole nightly sync.
export const MAX_RETRY_AFTER_MS = 120000;

// GitHub reports some rate limits as 403 rather than 429.
export function httpError(response, message, reason = '') {
  const error = new Error(message);
  error.status = response.status;
  error.rateLimited = response.status === 429 || response.status === 403
    && (response.headers.get('x-ratelimit-remaining') === '0' || response.headers.has('retry-after') || /rate limit/i.test(reason));
  return error;
}
// Source adapters wrap errors to name the file or feed, so check each cause.
export function isRateLimited(error) {
  for (let e = error; e; e = e.cause) if (e.rateLimited) return true;
  return false;
}

export async function request(url, options = {}) {
  const { maxBytes = 20000000, attempts = 4, fetchImpl = fetch, ...init } = options;
  for (let attempt = 0; attempt < attempts; attempt++) {
    let response;
    try { response = await fetchImpl(url, { ...init, signal: init.signal ?? AbortSignal.timeout(60000) }); }
    catch (error) {
      if (attempt === attempts - 1 || !(error instanceof TypeError || error.name === 'TimeoutError')) throw error;
      await setTimeout(Math.min(30000, 1000 * 2 ** attempt));
      continue;
    }
    const header = response.headers.get('retry-after');
    const retry = header === null ? NaN : /^\d+$/.test(header) ? Number(header) * 1000 : Date.parse(header) - Date.now();
    if ((response.status === 429 || response.status >= 500) && attempt < attempts - 1 && !(retry > MAX_RETRY_AFTER_MS)) {
      await response.body?.cancel();
      await setTimeout(Number.isFinite(retry) ? Math.max(0, retry) : Math.min(30000, 1000 * 2 ** attempt));
      continue;
    }
    if (!response.ok) {
      const reason = new URL(url).hostname === 'api.github.com' ? await githubErrorMessage(response) : (await response.body?.cancel(), '');
      throw httpError(response, `HTTP ${response.status}: ${new URL(url).origin}${new URL(url).pathname}${reason ? ` (${reason})` : ''}`, reason);
    }
    if (Number(response.headers.get('content-length')) > maxBytes) { await response.body?.cancel(); throw new Error(`Response exceeds ${maxBytes} bytes`); }
    try {
      const chunks = []; let total = 0;
      for await (const part of response.body ?? []) {
        total += part.length;
        if (total > maxBytes) throw new Error(`Response exceeds ${maxBytes} bytes`);
        chunks.push(part);
      }
      return { response, bytes: Buffer.concat(chunks) };
    } catch (error) {
      // A connection can close after successful headers. Discard partial bytes
      // and retry the entire response; never accept a truncated article.
      if (attempt === attempts - 1 || !(error instanceof TypeError || error.name === 'TimeoutError')) throw error;
      await setTimeout(Math.min(30000, 1000 * 2 ** attempt));
    }
  }
}
// GitHub explains refusals in a short JSON body, for example that Actions may
// not create pull requests. A 422 says only "Validation Failed" and lists the
// reasons under errors. Read at most 4 KB and keep only the messages.
async function githubErrorMessage(response) {
  const chunks = []; let total = 0;
  try {
    for await (const part of response.body ?? []) {
      chunks.push(part); total += part.length;
      if (total >= 4096) break;
    }
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    const details = (Array.isArray(data.errors) ? data.errors : []).map(e => typeof e === 'string' ? e : e?.message).filter(m => typeof m === 'string' && m);
    const message = [data.message, details.join('; ')].filter(m => typeof m === 'string' && m).join(': ');
    return message.replace(/\s+/g, ' ').slice(0, 300);
  } catch { return ''; } finally { await response.body?.cancel().catch(() => {}); }
}
export async function getJson(url, options) { return JSON.parse((await request(url, options)).bytes.toString('utf8')); }
export const githubHeaders = (token) => ({ Accept: 'application/vnd.github+json', 'User-Agent': 'bendyline-knowledge/0.1', ...(token ? { Authorization: `Bearer ${token}` } : {}) });
export const githubApi = (path, { token = process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN, ...options } = {}) => getJson(`https://api.github.com${path}`, { ...options, headers: { ...githubHeaders(token), ...options.headers } });
