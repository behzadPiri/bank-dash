import assert from 'node:assert/strict';
import test from 'node:test';
import {
  NAVIGATION_ITEMS,
  filterNavigationItems,
  getNavigationItemByPathname,
  isNavigationItemActive
} from '../src/shared/layout/navigation.ts';

const expectedDestinations = [
  ['dashboard', '/dashboard'],
  ['transactions', '/transactions'],
  ['accounts', '/accounts'],
  ['investments', '/investments'],
  ['credit-cards', '/credit-cards'],
  ['loans', '/loans'],
  ['services', '/services'],
  ['settings', '/settings']
];

test('navigation model contains exactly the eight implemented destinations', () => {
  assert.deepEqual(
    NAVIGATION_ITEMS.map((item) => [item.id, item.href]),
    expectedDestinations
  );
  assert.equal(NAVIGATION_ITEMS.length, 8);
  assert.ok(
    NAVIGATION_ITEMS.every((item) => !item.href.includes('privileges'))
  );
});

test('navigation ids and hrefs are unique and have valid absolute paths', () => {
  const ids = NAVIGATION_ITEMS.map((item) => item.id);
  const hrefs = NAVIGATION_ITEMS.map((item) => item.href);

  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(hrefs).size, hrefs.length);
  assert.ok(hrefs.every((href) => href.startsWith('/')));
  assert.ok(
    NAVIGATION_ITEMS.every(
      (item) =>
        item.labelKey.startsWith('navigation.items.') &&
        item.titleKey.startsWith('header.titles.')
    )
  );
});

test('active navigation matching handles exact and nested paths only', () => {
  assert.equal(
    isNavigationItemActive({href: '/settings'}, '/settings'),
    true
  );
  assert.equal(
    isNavigationItemActive({href: '/settings'}, '/settings/'),
    true
  );
  assert.equal(
    isNavigationItemActive({href: '/settings'}, '/settings/security'),
    true
  );
  assert.equal(
    isNavigationItemActive({href: '/settings'}, '/settings-archive'),
    false
  );
  assert.equal(
    getNavigationItemByPathname('/dashboard')?.id,
    'dashboard'
  );
  assert.equal(getNavigationItemByPathname('/unknown'), undefined);
});

test('navigation filtering matches localized label or title case-insensitively', () => {
  const localizedItems = [
    {
      id: 'dashboard',
      href: '/dashboard',
      label: 'داشبورد',
      title: 'نمای کلی'
    },
    {
      id: 'dashboard',
      href: '/dashboard',
      label: 'Dashboard',
      title: 'Overview'
    },
    {
      id: 'settings',
      href: '/settings',
      label: 'Settings',
      title: 'تنظیمات'
    }
  ];

  assert.equal(filterNavigationItems(localizedItems, '').length, 3);
  assert.equal(filterNavigationItems(localizedItems, '   ').length, 3);
  assert.deepEqual(
    filterNavigationItems(localizedItems, '  overview ').map((item) => item.id),
    ['dashboard']
  );
  assert.deepEqual(
    filterNavigationItems(localizedItems, 'SETTINGS').map((item) => item.id),
    ['settings']
  );
  assert.deepEqual(
    filterNavigationItems(localizedItems, 'نمای').map((item) => item.id),
    ['dashboard']
  );
  assert.deepEqual(
    filterNavigationItems(localizedItems, 'تنظیمات').map((item) => item.id),
    ['settings']
  );
  assert.deepEqual(filterNavigationItems(localizedItems, 'no-result'), []);
});
