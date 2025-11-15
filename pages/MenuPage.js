class MenuPage {
    constructor(page) {
        this.page = page;
        this.menuBtn = page.locator("//button[@id='react-burger-menu-btn']");
        this.logoutBtn = page.locator("//a[@id='logout_sidebar_link']");
    }

    async logout() {
        await this.menuBtn.click();
        await this.logoutBtn.click();
    }
}

module.exports = { MenuPage };
