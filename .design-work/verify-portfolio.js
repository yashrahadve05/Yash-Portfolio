async (page) => {
  const checks = [];
  const errors = [];
  const assert = (condition, message) => { if (!condition) throw new Error(message); checks.push(message); };
  page.on('pageerror', error => errors.push(error.message));
  await page.route('https://api.web3forms.com/submit', route => route.abort());
  await page.goto('http://127.0.0.1:5173/');
  await page.evaluate(() => localStorage.removeItem('portfolio-theme'));
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  for (const width of [390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    const bounds = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert(bounds.scroll <= bounds.width, `Homepage has no horizontal overflow at ${width}px`);
  }
  assert(await page.evaluate(() => document.fonts.check('700 48px "Plus Jakarta Sans"')), 'Approved heading font loaded');
  await page.screenshot({ path: '.design-work/home-desktop.png', fullPage: false });
  await page.locator('#about').screenshot({ path: '.design-work/about-desktop.png' });
  await page.locator('.site-footer').screenshot({ path: '.design-work/footer-desktop.png' });
  const trigger = page.getByRole('button', { name: 'Learn more', exact: true }).first();
  await trigger.click();
  assert(await page.getByRole('dialog').isVisible(), 'Project detail opens from featured work');
  for (let n = 0; n < 12; n++) {
    await page.keyboard.press('Tab');
    assert(await page.evaluate(() => document.querySelector('dialog').contains(document.activeElement)), `Dialog contains keyboard focus (${n + 1})`);
  }
  await page.keyboard.press('Escape');
  assert(!(await page.getByRole('dialog').isVisible()), 'Escape dismisses project dialog');
  assert(await trigger.evaluate(el => el === document.activeElement), 'Dialog returns focus to its trigger');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  assert(await page.evaluate(() => document.documentElement.dataset.theme === 'light'), 'Light theme applies');
  await page.reload();
  assert(await page.evaluate(() => document.documentElement.dataset.theme === 'light'), 'Theme choice persists after reload');
  await page.locator('.site-footer').screenshot({ path: '.design-work/footer-light.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  assert(await page.getByRole('navigation', { name: 'Mobile navigation' }).isVisible(), 'Mobile navigation opens');
  await page.keyboard.press('Escape');
  assert(!(await page.getByRole('navigation', { name: 'Mobile navigation' }).count()), 'Escape dismisses mobile navigation');
  assert(await page.getByRole('button', { name: 'Open navigation menu' }).evaluate(el => el === document.activeElement), 'Mobile navigation returns focus');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'About', exact: true }).click();
  await page.waitForFunction(() => { const top = document.querySelector('#about').getBoundingClientRect().top; return top >= 80 && top <= 140; });
  assert(await page.locator('#about').evaluate(el => el.getBoundingClientRect().top >= 80), 'Mobile About link reaches its section below navigation');
  await page.locator('#about').screenshot({ path: '.design-work/about-mobile.png' });
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: '.design-work/home-mobile.png' });
  await page.getByRole('link', { name: 'View all projects' }).click();
  await page.waitForURL('**/projects');
  await page.getByRole('button', { name: 'Experiments', exact: true }).click();
  assert(await page.locator('.archive-card').count() === 2, 'Experiments filter returns two matching projects');
  await page.getByRole('button', { name: 'All projects', exact: true }).click();
  assert(await page.locator('.archive-card').count() === 6, 'All projects filter restores six projects');
  for (const width of [390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `Collection has no overflow at ${width}px`);
  }
  await page.reload();
  assert(await page.getByRole('heading', { level: 1 }).isVisible(), 'Project collection survives direct refresh');
  await page.getByRole('link', { name: 'ResumeCraft AI' }).click();
  await page.waitForURL('**/projects?project=1');
  await page.getByRole('dialog').waitFor({ state: 'visible' });
  assert(await page.getByRole('dialog').isVisible(), 'Footer project link opens matching detail');
  await page.keyboard.press('Escape');
  await page.getByRole('navigation', { name: 'Footer navigation' }).getByRole('link', { name: 'Contact', exact: true }).click();
  await page.waitForURL('**/#contact');
  await page.getByLabel('Name', { exact: false }).fill('Browser verification');
  await page.getByRole('textbox', { name: 'Email', exact: false }).fill('test@example.com');
  await page.getByLabel('Message', { exact: false }).fill('Browser verification only. No message should be sent.');
  await page.getByRole('button', { name: 'Send message' }).click();
  assert(await page.getByRole('alert').innerText().then(t => t.includes('not configured')), 'Unconfigured form reports the email fallback');
  assert(await page.getByLabel('Message', { exact: false }).inputValue().then(t => t.includes('verification')), 'Contact form preserves input after failure');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('http://127.0.0.1:5173/');
  const role = await page.locator('.hero-role').innerText();
  await page.waitForTimeout(3400);
  assert(await page.locator('.hero-role').innerText() === role, 'Reduced motion keeps the hero role stable');
  for (const path of ['/assets/Yash_Kumar.Resume.pdf', '/assets/ResumeCraftAI.png', '/assets/CodeMastery.png', '/assets/StockInsights.png', '/assets/Crypto_Tracker.png', '/assets/coming-soon.png']) {
    const response = await page.request.get(`http://127.0.0.1:5173${path}`);
    assert(response.ok() && (await response.body()).length > 0, `Asset exists: ${path}`);
  }
  await page.goto('http://127.0.0.1:5173/editorial');
  assert(await page.getByRole('heading', { name: 'Notes & explorations.' }).isVisible(), 'Editorial has a useful empty state');
  await page.goto('http://127.0.0.1:5173/not-a-page');
  assert(await page.getByRole('heading', { name: 'Page not found.' }).isVisible(), 'Unknown routes have a recovery link');
  assert(errors.length === 0, `No browser runtime errors: ${errors.join(', ')}`);
  return { passed: checks.length, checks };
}
