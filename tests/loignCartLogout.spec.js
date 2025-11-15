import { test, expect } from '@playwright/test';
const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { MenuPage } = require('../pages/MenuPage');

test('Login, add product, verify cart and logout', async ({ page }) => {

    const login = new LoginPage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const menu = new MenuPage(page);

    await page.goto("https://www.saucedemo.com/");

    // Login
    await login.login("standard_user", "secret_sauce");

    // Add first product and move to cart
    await product.addFirstProductToCart();

    // Verify product name
    const match = await cart.verifyProduct(product.productName);
    expect(match).toBeTruthy();

    // Logout
    await menu.logout();
});
