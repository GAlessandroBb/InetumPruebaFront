import { Given, When, Then } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import {LoginSauceDemo} from '../../pages/Login/loginPage'

let loginPage: LoginSauceDemo

Given('I am on the login page', async function () {
    this.loginPage = new LoginSauceDemo(this.page)
    await this.loginPage.navigate()
})

    
When('I login with valid credentials', async function (this: CustomWorld){
    await this.loginPage.login('standard_user', 'secret_sauce')
    await this.loginPage.loginSuccess()
})
