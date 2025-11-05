import { Page, Locator, expect } from "@playwright/test";

export class ProductsPage {

    private readonly cartIcon: Locator;
    private readonly name: Locator;

    constructor(private page: Page) { 

        this.cartIcon = page.locator('.shopping_cart_link');
        this.name = page.locator('[data-test="inventory-item-name"]');

    }

    async addItemToCart(productName: string) {

        
        await expect(this.name).toContainText("Sauce Labs Bolt T-Shirt")
        await this.page.locator('button:has-text("Add to cart")').click();

        // const count = await products.count();
        // for (let i = 0; i < count; i++) {
        //     const product = products.nth(i);
        //     const name = await product.locator('.inventory_item_name').innerText();

        //     if (name.trim() === productName.trim()) {
        //         await product.locator('button:has-text("Add to cart")').click();
        //         break;
        //     }
        // }
    }
    

    async goToCart() {

        await this.cartIcon.click();

    }
}