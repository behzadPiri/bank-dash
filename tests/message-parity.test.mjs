import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);
const messagesRoot = path.join(projectRoot, 'src', 'messages');

/** همه مسیرهای کلید تودرتو را به‌صورت رشته‌های نقطه‌ای برمی‌گرداند. */
function collectKeyPaths(value, prefix = '') {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return [prefix];
  }

  return Object.entries(value).flatMap(([key, child]) => {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    return collectKeyPaths(child, nextPrefix);
  });
}

/** فایل‌های JSON یک locale را به ترتیب الفبا برمی‌گرداند. */
function readLocaleMessages(locale) {
  const localeDir = path.join(messagesRoot, locale);
  return Object.fromEntries(
    readdirSync(localeDir)
      .filter((file) => file.endsWith('.json'))
      .sort()
      .map((file) => [
        file,
        JSON.parse(readFileSync(path.join(localeDir, file), 'utf8'))
      ])
  );
}

test('fa and en message files have identical key sets', () => {
  const faMessages = readLocaleMessages('fa');
  const enMessages = readLocaleMessages('en');

  assert.deepEqual(
    Object.keys(faMessages),
    Object.keys(enMessages),
    'fa and en must contain the same message files'
  );

  for (const file of Object.keys(faMessages)) {
    const faKeys = collectKeyPaths(faMessages[file]).sort();
    const enKeys = collectKeyPaths(enMessages[file]).sort();

    assert.deepEqual(
      faKeys,
      enKeys,
      `${file} must have identical fa/en key paths`
    );
  }
});
