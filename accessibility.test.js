const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('홈 페이지 접근성', async ({ page }) => {
  await page.goto('/');

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});

test('회원가입 폼 접근성', async ({ page }) => {
  await page.goto('/signup');

  // 키보드 탐색 테스트
  await page.keyboard.press('Tab');
  const focusedEl = await page.evaluate(() =>
    document.activeElement?.tagName
  );
  expect(focusedEl).toBeTruthy();

  // axe 검사
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toHaveLength(0);
});
