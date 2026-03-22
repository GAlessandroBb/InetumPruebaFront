import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from '../basePage'
import { environment } from '../../config/environment'

export class ProductListDemo extends BasePage {
    readonly page: Page

    constructor(page: Page) {
        super(page)
        this.page = page
    }

    async addProduct(): Promise<void> {
        await this.page.click('#add-to-cart-sauce-labs-backpack')
    }

    async clickCart(): Promise<void> {
        await this.page.click('#shopping_cart_container')
    }      
}
