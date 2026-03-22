import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from '../basePage'
import { environment } from '../../config/environment'

export class CartDemo extends BasePage {
    readonly page: Page

    constructor(page: Page) {
        super(page)
        this.page = page
    }

    async clickCheckout(): Promise<void> {
        await this.page.click('#checkout')
    }       
}
