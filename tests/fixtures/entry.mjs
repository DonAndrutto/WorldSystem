// Exercise the same entry control on fresh loads, restores and the text reader.
// Audio tests can preserve the first trusted gesture for their own assertions.
export async function enterWorld(page, { preserveGesture = false } = {}) {
  const button = page.locator('#entry-button');
  if (preserveGesture) await button.evaluate(element => element.click());
  else await button.click();
  await page.locator('#entry-screen').waitFor({ state: 'detached' });
  await page.locator('.app-intro').waitFor({ state: 'hidden' });
}
