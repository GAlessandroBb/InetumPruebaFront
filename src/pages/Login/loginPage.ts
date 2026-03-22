import { expect, Locator, Page } from '@playwright/test'
import { BasePage } from '../basePage'
import { environment } from '../../config/environment'

export class LoginSauceDemo extends BasePage {
    readonly page: Page
    private readonly usuarioInput: Locator
    private readonly passwordInput: Locator
    private readonly loginButton: Locator

    constructor(page: Page) {
        super(page)
        this.page = page
        this.usuarioInput = page.locator('#user-name')
        this.passwordInput = page.locator('#password')
        this.loginButton = page.locator('#login-button')
    }



    async navigate(): Promise<void> {
        await this.navigateTo('/')
        await this.waitForLoaded()
    }

    async waitForLoaded(): Promise<void> {
        await this.page.waitForSelector('#login-button', { state: 'visible' })
    }

    async login(user: string, password: string): Promise<void> {
        await this.usuarioInput.fill(user)
        await this.passwordInput.fill(password)
        await this.loginButton.click()
    }

    async loginSuccess(): Promise<void> {
        await expect(this.page).toHaveURL(/.*inventory.html/, {timeout: environment.test.timeout})
        console.log('Usuario logeado correctamente')
    }

    async loginFail(): Promise<void> {
        await this.loginButton.click()
        const error = this.page.locator('[data-test="error"]')
        await expect(error).toBeVisible()
        await expect(error).toHaveText(/locked out/)
        console.log('Usuario BLOQUEADO')
    }
}
