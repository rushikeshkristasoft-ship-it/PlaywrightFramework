import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BooksPage } from '../pages/BooksPage';

// Increase timeout to 60 seconds for this entire test
test.setTimeout(60000); 

test('Verify Login and Books Page Dashboard', async ({ page }) => {
    
    //create object of Login page class

    const loginPage = new LoginPage(page);
    
    //create object of Books page class

    const booksPage = new BooksPage(page);
    
    // Fetch credentials securely 

   // loaded via .env process

    const username =process.env.USER_NAME;

    const password =process.env.PASSWORD;

    //Execution Flow

    await loginPage.navigateToLogin();
    await loginPage.login(username,password);

    //Post=Login Validations
   // await page.waitForTimeout(3000);

    const displayedUser = await booksPage.getUserNameText();
    const logoutButtonTitle = await booksPage.getLogOutbuttonTitle();

    //add Assertions

    expect(displayedUser).toBe(username)
    expect(logoutButtonTitle).toBe("Logout");
    
  
});