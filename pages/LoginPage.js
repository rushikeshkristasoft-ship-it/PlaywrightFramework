class LoginPage{

//page specific class
//1. Constructor method : initialise the object or class variables
//2. inside constructor methods we have to define locators
//page object repository

    constructor(page) {

        this.page=page;
        this.usernameInput=page.locator("//input[@id='userName']");
        this.passwordInput=page.locator("//input[@id='password']");
        this.loginButton=page.locator("//button[@id='login']");
        
 }

 //3. Operations Method
        //a. Nevigate to the Login Page.

        async navigateToLogin(){
            await this.page.goto("/login");
        }
       
        //b. Login with valid username and password.
        async login(username, password){
            await this.usernameInput.fill(username);
            await this.passwordInput.fill(password);
            await this.loginButton.click();

        }
}
module.exports = { LoginPage };




