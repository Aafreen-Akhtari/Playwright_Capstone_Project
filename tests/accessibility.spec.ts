
import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../fixtures/baseFixtures';


const pagesToScan = [
  { name: 'Home', path: '/' },
  { name: 'Login', path: '/login' },
];
const knownIssueSelectors = ['#subscribe'];
for (const item of pagesToScan) {
  test(`${item.name} page has no critical accessibility issues`, async ({ page }, testInfo) => {
    await page.goto(item.path);
    
    let axe = new AxeBuilder({ page });
    for (const selector of knownIssueSelectors) {
      axe = axe.exclude(selector); 
    }

   const results = await axe.analyze();

    await testInfo.attach(`axe-${item.name}.json`, {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });

    const critical = results.violations.filter((v) => v.impact === 'critical');
    expect(critical, 'critical accessibility violations').toEqual([]);
  });
}
