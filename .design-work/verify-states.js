async (page) => {
  const checks = [];
  const errors = [];
  const assert = (condition, message) => { if (!condition) throw new Error(message); checks.push(message); };
  page.on('pageerror', error => errors.push(error.message));
  let mode = 'error';
  await page.route('https://api.web3forms.com/submit', async route => {
    await new Promise(resolve => setTimeout(resolve, 350));
    await route.fulfill({ status: mode === 'success' ? 200 : 500, contentType: 'application/json', body: JSON.stringify({ success: mode === 'success' }) });
  });
  await page.route('https://api.github.com/users/yashrahadve05', route => route.fulfill({ status: 503, body: '{}' }));
  await page.route('https://alfa-leetcode-api.onrender.com/**', route => route.fulfill({ status: 503, body: '{}' }));
  await page.goto('http://127.0.0.1:5174/');
  await page.getByRole('textbox', { name: 'Name', exact: false }).fill('Browser verification');
  await page.getByRole('textbox', { name: 'Email', exact: false }).fill('test@example.com');
  await page.getByRole('textbox', { name: 'Message', exact: false }).fill('Mock only. Never deliver this message.');
  await page.getByRole('button', { name: 'Send message' }).click();
  assert(await page.getByRole('button', { name: 'Sending…' }).isDisabled(), 'Pending form disables duplicate submissions');
  await page.getByRole('alert').waitFor();
  assert(await page.getByRole('alert').innerText().then(t => t.includes('Could not send')), 'Server failure shows retryable error');
  assert(await page.getByRole('textbox', { name: 'Message', exact: false }).inputValue() === 'Mock only. Never deliver this message.', 'Server failure preserves message');
  mode = 'success';
  await page.getByRole('button', { name: 'Send message' }).click();
  await page.getByText('Message sent successfully. Thanks for reaching out!').waitFor();
  assert(await page.getByRole('textbox', { name: 'Message', exact: false }).inputValue() === '', 'Confirmed success clears the form');
  await page.getByRole('textbox', { name: 'Name', exact: false }).fill('New draft');
  assert(await page.getByText('Message sent successfully. Thanks for reaching out!').count() === 0, 'Editing clears stale success feedback');
  assert(await page.locator('.profile-error').filter({ hasText: 'Profile data is unavailable right now.' }).count() === 2, 'GitHub and LeetCode fail independently with readable states');
  const missing = await page.locator('.metric-numbers').first().innerText();
  assert(missing.includes('—') && !missing.includes('0'), 'Unavailable profile counts are not misrepresented as zero');
  await page.unroute('https://api.github.com/users/yashrahadve05');
  await page.route('https://api.github.com/users/yashrahadve05', route => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ public_repos: 26, followers: 10 }) }));
  await page.locator('.metric-card').first().getByRole('button', { name: 'Try again' }).click();
  await page.locator('.metric-numbers').first().getByText('26', { exact: true }).waitFor();
  assert(await page.locator('.metric-card').nth(1).locator('.profile-error').isVisible(), 'GitHub retry does not hide LeetCode failure');
  const contrast = await page.evaluate(() => {
    const luminance = hex => { const values = hex.trim().replace('#', '').match(/.{2}/g).map(x => parseInt(x, 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return values[0] * .2126 + values[1] * .7152 + values[2] * .0722; };
    const result = [];
    for (const theme of ['dark', 'light']) { document.documentElement.dataset.theme = theme; const s = getComputedStyle(document.documentElement); const bg = luminance(s.getPropertyValue('--background')); for (const token of ['--foreground', '--secondary', '--muted', '--teal', '--sky', '--amber', '--rose']) { const fg = luminance(s.getPropertyValue(token)); result.push({ theme, token, ratio: (Math.max(bg, fg) + .05) / (Math.min(bg, fg) + .05) }); } }
    return result;
  });
  assert(contrast.every(c => c.ratio >= 4.5), `All text palette tokens meet AA against page backgrounds: ${JSON.stringify(contrast)}`);
  await page.unroute('https://api.github.com/users/yashrahadve05');
  await page.route('https://api.github.com/users/yashrahadve05', route => route.fulfill({ contentType: 'application/json', body: '{}' }));
  await page.reload();
  await page.locator('.metric-card').first().getByText('Profile data is unavailable right now.').waitFor();
  assert(await page.locator('.metric-numbers').first().innerText().then(text => text.includes('—')), 'Malformed successful profile response is treated as unavailable');
  assert(errors.length === 0, `No runtime errors in async-state checks: ${errors.join(', ')}`);
  return { passed: checks.length, checks };
}
