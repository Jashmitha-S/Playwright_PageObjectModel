import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/Login'

test('test', async ({ page }) => {
    
    const Login = new LoginPage(page); //instance of the class

    await Login.gotoLoginPage();
    await Login.enterUsername('Admin');
    await Login.enterPassword('admin123');
    await Login.clickOnLogin();

})