const TARGETS = [
  { label: 'tools', url: 'https://space-sign.ai/tools' },
  { label: 'author/jordan-lee', url: 'https://space-sign.ai/author/jordan-lee' },
  { label: 'blog tagged query', url: 'https://space-sign.ai/blog?tag=Healthcare' },
  { label: 'blog canonical', url: 'https://space-sign.ai/blog' },
];

const ATTEMPTS = Number(process.env.ATTEMPTS || 3);
const TIMEOUT_MS = Number(process.env.TIMEOUT_MS || 15000);
const BASE_URL = process.env.BASE_URL;

function resolveUrl(rawUrl) {
  if (!BASE_URL) return rawUrl;
  const parsed = new URL(rawUrl);
  return new URL(`${parsed.pathname}${parsed.search}`, BASE_URL).toString();
}

async function probe(url) {
  const started = performance.now();

  const response = await fetch(url, {
    redirect: 'follow',
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: {
      accept: 'text/html,application/xhtml+xml',
      'user-agent': 'space-sign-5xx-regression-check/1.0',
    },
  });

  const body = await response.text();
  const elapsedMs = Math.round(performance.now() - started);

  return {
    status: response.status,
    elapsedMs,
    bytes: Buffer.byteLength(body),
    contentType: response.headers.get('content-type') || '',
    server: response.headers.get('server') || '',
    cacheStatus: response.headers.get('cache-status') || '',
    nextjsDate: response.headers.get('x-nextjs-date') || '',
  };
}

async function main() {
  let failed = false;

  for (const target of TARGETS) {
    const url = resolveUrl(target.url);
    console.log(`\n${target.label}: ${url}`);

    for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
      try {
        const result = await probe(url);
        const okStatus = result.status >= 200 && result.status < 300;
        const okBody = result.contentType.includes('text/html') && result.bytes > 500;

        console.log(
          `  attempt ${attempt}: ${result.status} ${result.elapsedMs}ms ${result.bytes}B ` +
            `server=${result.server || 'unknown'} cache=${result.cacheStatus || 'n/a'} ` +
            `nextjs-date=${result.nextjsDate || 'n/a'}`
        );

        if (!okStatus || !okBody) {
          console.error(
            `  FAIL: expected a non-empty 2xx HTML response; got status=${result.status}, ` +
              `content-type=${result.contentType || 'none'}, bytes=${result.bytes}`
          );
          failed = true;
        }
      } catch (error) {
        console.error(`  FAIL: ${error?.message || error}`);
        failed = true;
      }
    }
  }

  if (failed) {
    console.error('\nCritical route check failed.');
    process.exitCode = 1;
    return;
  }

  console.log('\nAll critical routes returned non-empty 2xx HTML responses.');
}

main();
