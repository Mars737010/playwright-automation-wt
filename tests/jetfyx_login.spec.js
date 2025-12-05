import{test, expect} from '@playwright/test';
test.only('demo login test 1', async ({page}) => {
    await page.goto('https://trade.jetfyx.com/login')
    await page.pause()
    const username = page.locator('input[name="username"], input[type="text"]');
await username.first().click();
await username.first().fill('johnsmith@yopmail.com');
const password = page.locator('input[type="password"], input[name="password"]');
  await password.first().click();
  await password.first().fill('JohnSmith@1256');
  const loginButton = page.getByRole('button', { name: /sign in/i });
  await loginButton.click();
  await expect(page).toHaveURL(/.*dashboard/i);
})



