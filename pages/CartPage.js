class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItemName = page.locator('.inventory_item_name');
    }

    async verifyProduct(expectedName) {
        const name = await this.cartItemName.textContent();
        return name.trim() === expectedName.trim();
    }
}

module.exports = { CartPage };
