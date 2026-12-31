import assert from 'node:assert/strict';
import test from 'node:test';
import {
  THEME_COOKIE_NAME,
  getNextAutomaticBoundary,
  getThemeCookieString,
  parseThemePreference,
  readThemePreference,
  resolveAutomaticTheme,
  resolveTheme
} from '../src/core/theme/theme.ts';

/** یک Date محلی با ساعت و دقیقه مشخص می‌سازد. */
function localTime(hour, minute = 0) {
  return new Date(2026, 0, 15, hour, minute, 0, 0);
}

test('Automatic boundaries resolve Morning/Afternoon/Night correctly', () => {
  assert.equal(resolveAutomaticTheme(localTime(4, 59)), 'night');
  assert.equal(resolveAutomaticTheme(localTime(5, 0)), 'morning');
  assert.equal(resolveAutomaticTheme(localTime(12, 59)), 'morning');
  assert.equal(resolveAutomaticTheme(localTime(13, 0)), 'afternoon');
  assert.equal(resolveAutomaticTheme(localTime(18, 59)), 'afternoon');
  assert.equal(resolveAutomaticTheme(localTime(19, 0)), 'night');
});

test('manual preference overrides Automatic and invalid input falls back', () => {
  assert.equal(resolveTheme('morning', localTime(20, 0)), 'morning');
  assert.equal(resolveTheme('afternoon', localTime(23, 0)), 'afternoon');
  assert.equal(resolveTheme('night', localTime(9, 0)), 'night');
  assert.equal(resolveTheme('automatic', localTime(9, 0)), 'morning');

  assert.equal(parseThemePreference('bogus'), 'automatic');
  assert.equal(parseThemePreference(''), 'automatic');
  assert.equal(parseThemePreference(null), 'automatic');
  assert.equal(resolveTheme('bogus', localTime(14, 0)), 'afternoon');
  assert.equal(resolveTheme(undefined, localTime(21, 0)), 'night');
});

test('cookie preference parsing and invalid fallback', () => {
  assert.equal(
    readThemePreference(`${THEME_COOKIE_NAME}=afternoon`),
    'afternoon'
  );
  assert.equal(
    readThemePreference(`foo=bar; ${THEME_COOKIE_NAME}=night; other=1`),
    'night'
  );
  assert.equal(
    readThemePreference(`${THEME_COOKIE_NAME}=not-a-theme`),
    'automatic'
  );
  assert.equal(readThemePreference('foo=bar'), 'automatic');
  assert.equal(
    readThemePreference(`${THEME_COOKIE_NAME}=%E0%A4%A`),
    'automatic'
  );
});

test('theme cookie includes required attributes and one-year max age', () => {
  assert.equal(
    getThemeCookieString('automatic'),
    `${THEME_COOKIE_NAME}=automatic; Path=/; SameSite=Lax; Max-Age=31536000`
  );
});

test('invalid Date falls back deterministically to Morning', () => {
  assert.equal(resolveAutomaticTheme(new Date('invalid')), 'morning');
});

test('next Automatic boundary handles same-day and next-day transitions', () => {
  assert.equal(getNextAutomaticBoundary(localTime(4, 59)).getHours(), 5);
  assert.equal(getNextAutomaticBoundary(localTime(5, 0)).getHours(), 13);
  assert.equal(getNextAutomaticBoundary(localTime(13, 0)).getHours(), 19);

  const afterNight = getNextAutomaticBoundary(localTime(19, 0));
  assert.equal(afterNight.getHours(), 5);
  assert.equal(afterNight.getDate(), 16);
});
