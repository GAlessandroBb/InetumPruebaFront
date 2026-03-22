import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from '../basePage'
import { environment } from '../../config/environment'

export class CheckoutDemo extends BasePage {
    readonly page: Page

    constructor(page: Page) {
        super(page)
        this.page = page
    }

    async completeInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
        await this.page.fill('#first-name', firstName)
        await this.page.fill('#last-name', lastName)
        await this.page.fill('#postal-code', postalCode)
        await this.page.click('#continue')
    }   

    // async navigateTwo(): Promise<void> {
    async finish(): Promise<void> {
        // await this.navigateTo(environment.baseUrl + '/checkout-step-two.html')
        // await this.page.waitForSelector('.cart_item', { state: 'visible' })
        await this.page.click('#finish')
    }
    
    async Complete(): Promise<void> {
        // await this.navigateTo(environment.baseUrl + '/checkout-complete.html')
        await this.page.waitForSelector('#back-to-products', { state: 'visible' })
        console.log('Venta completada')
    }
}