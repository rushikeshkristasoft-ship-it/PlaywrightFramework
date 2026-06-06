class BooksPage {

    // page object repo 
    // constructer function 
    // page operation methods 

 
constructor(page) {

        this.page = page;

        this.userNameLabel = page.locator("//label[@id='userName-value']");

        this.logoutButton = page.locator("//button[text()='Logout']");

    }

    // verify the logged in user name label

    async getUserNameText() {

        return await this.userNameLabel.textContent();

    }

    // verify the log button is visible 

    async getLogOutbuttonTitle(){

        return await this.logoutButton.textContent();

    }
}
module.exports = { BooksPage };





