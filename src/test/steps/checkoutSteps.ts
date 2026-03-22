import { Given, When, Then } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import {CheckoutDemo} from '../../pages/Checkout/fullCheckout'

let checkoutPage: CheckoutDemo

Given('I complete the purchase', async function (this: CustomWorld) {
        checkoutPage = new CheckoutDemo(this.page)
        await checkoutPage.completeInformation('Gabriel', 'Benites', '02310')
        await checkoutPage.finish()
})

Then('I should see the confirmation', async () => {
    await checkoutPage.Complete()
})