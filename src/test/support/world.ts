import { setWorldConstructor } from '@cucumber/cucumber'
import { Browser, Page, chromium } from 'playwright'
import { LoginSauceDemo } from '../../pages/Login/loginPage'


export class CustomWorld {
    browser!: Browser
    page!: Page
    loginPage!: LoginSauceDemo

    async init() {
        this.browser = await chromium.launch({ headless: false })
        const context = await this.browser.newContext()
        this.page = await context.newPage()
    }

    async close() {
        await this.browser.close()
    }
}

setWorldConstructor(CustomWorld)