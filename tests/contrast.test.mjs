import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
);
const globalsCss = readFileSync(
  path.join(projectRoot, 'src', 'app', 'globals.css'),
  'utf8'
);

const MIN_TEXT_CONTRAST = 4.5;

/** محتوای بلوک CSS یک تم را با نام انتخابگر آن برمی‌گرداند. */
function readThemeBlock(selectorPattern) {
  const match = globalsCss.match(
    new RegExp(`${selectorPattern}\\s*\\{([\\s\\S]*?)\\n\\}`)
  );
  assert.ok(match, `theme block not found: ${selectorPattern}`);

  const tokens = {};
  for (const line of match[1].split('\n')) {
    const tokenMatch = line.match(/^\s*(--color-[a-z0-9-]+)\s*:\s*([^;]+);/);
    if (tokenMatch) {
      tokens[tokenMatch[1]] = tokenMatch[2].trim();
    }
  }
  return tokens;
}

/** روشنایی نسبی WCAG یک رنگ hex شش‌رقمی یا هشت‌رقمی را محاسبه می‌کند. */
function relativeLuminance(hex) {
  let value = hex.replace('#', '');
  if (value.length === 3) {
    value = value
      .split('')
      .map((char) => char + char)
      .join('');
  }
  if (value.length === 8) {
    value = value.slice(0, 6);
  }
  assert.match(value, /^[0-9a-f]{6}$/i, `expected hex color, got ${hex}`);

  const channels = [0, 2, 4].map((index) => {
    const channel = parseInt(value.slice(index, index + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return (
    0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
  );
}

/** نسبت کنتراست WCAG بین دو رنگ hex را برمی‌گرداند. */
function contrastRatio(foreground, background) {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  return (
    (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05)
  );
}

const themes = {
  morning: readThemeBlock(':root,\\s*html\\[data-theme="morning"\\]'),
  afternoon: readThemeBlock('html\\[data-theme="afternoon"\\]'),
  night: readThemeBlock('html\\[data-theme="night"\\]')
};

const textTokens = [
  '--color-text-primary',
  '--color-text-secondary',
  '--color-text-muted',
  '--color-brand',
  '--color-accent',
  '--color-success',
  '--color-warning',
  '--color-danger',
  '--color-info'
];

const backgroundTokens = ['--color-bg-canvas', '--color-bg-surface'];

test('primary, muted, brand, and status text meet WCAG AA on canvas and surface', () => {
  const ratios = [];

  for (const [themeName, tokens] of Object.entries(themes)) {
    for (const backgroundToken of backgroundTokens) {
      for (const textToken of textTokens) {
        const background = tokens[backgroundToken];
        const text = tokens[textToken];
        assert.ok(background, `${themeName}: missing ${backgroundToken}`);
        assert.ok(text, `${themeName}: missing ${textToken}`);

        const ratio = contrastRatio(text, background);
        const label = `${themeName} ${textToken} on ${backgroundToken}`;
        ratios.push({label, ratio});
        assert.ok(
          ratio >= MIN_TEXT_CONTRAST,
          `${label} contrast ${ratio.toFixed(2)} is below ${MIN_TEXT_CONTRAST}`
        );
      }
    }
  }

  const minimum = ratios.reduce(
    (lowest, entry) => (entry.ratio < lowest.ratio ? entry : lowest),
    ratios[0]
  );
  assert.ok(minimum.ratio >= MIN_TEXT_CONTRAST);
});

test('on-brand text and status text on soft backgrounds meet WCAG AA', () => {
  const pairs = [
    ['--color-text-on-brand', '--color-brand'],
    ['--color-brand', '--color-brand-soft'],
    ['--color-accent', '--color-accent-soft'],
    ['--color-success', '--color-success-soft'],
    ['--color-warning', '--color-warning-soft'],
    ['--color-danger', '--color-danger-soft'],
    ['--color-info', '--color-info-soft']
  ];

  for (const [themeName, tokens] of Object.entries(themes)) {
    for (const [textToken, backgroundToken] of pairs) {
      const ratio = contrastRatio(
        tokens[textToken],
        tokens[backgroundToken]
      );
      assert.ok(
        ratio >= MIN_TEXT_CONTRAST,
        `${themeName} ${textToken} on ${backgroundToken} contrast ${ratio.toFixed(
          2
        )} is below ${MIN_TEXT_CONTRAST}`
      );
    }
  }
});
