import { Given, When, Then } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import {LoginSauceDemo} from '../../pages/Login/loginPage'

let loginPage: LoginSauceDemo

Given('I am on the login page - negative', async function () {
    this.loginPage = new LoginSauceDemo(this.page)
    await this.loginPage.navigate()
})

    
When('I login with invalid credentials', async function (this: CustomWorld){
    await this.loginPage.login('locked_out_user', 'secret_sauce')
})

Then('Login should fail', async function (this: CustomWorld) {
    await this.loginPage.loginFail()
})