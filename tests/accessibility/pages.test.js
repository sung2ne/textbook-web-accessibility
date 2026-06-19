const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const pagesToTest = [
  { name: '홈', url: '/' },
  { name: '로그인', url: '/login' },
  { name: '회원가입', url: '/signup' },
  { name: '상품 목록', url: '/products' },
  { name: '장바구니', url: '/cart' },
];

for (const { name, url } of pagesToTest) {
  test(`${name} 페이지 접근성`, async ({ page }) => {
    await page.goto(url);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])  // WCAG 2.0 A, AA 기준
      .exclude('.third-party-widget')    // 제어 불가 외부 위젯 제외
      .analyze();

    // 위반 사항 있으면 상세 내용 출력 후 실패
    if (results.violations.length > 0) {
      console.log('접근성 위반:');
      results.violations.forEach(v => {
        console.log(`\n[${v.impact.toUpperCase()}] ${v.description}`);
        console.log(`  WCAG: ${v.tags.join(', ')}`);
        v.nodes.forEach(n => {
          console.log(`  요소: ${n.html}`);
        });
      });
    }

    expect(results.violations).toHaveLength(0);
  });
}
