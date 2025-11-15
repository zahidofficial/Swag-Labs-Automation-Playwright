class ProductPage {
    constructor(page) {
        this.page = page;
        this.firstProductName = page.locator('.inventory_item_name').first();
        this.firstAddToCartBtn = page.locator('(//button[contains(text(),"Add to cart")])[1]');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async addFirstProductToCart() {
        this.productName = await this.firstProductName.textContent();
        await this.firstAddToCartBtn.click();
        await this.cartIcon.click();
    }
}

module.exports = { ProductPage };
