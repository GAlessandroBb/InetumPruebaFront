import { Given, When, Then } from '@cucumber/cucumber'
import { CustomWorld } from '../support/world'
import {ProductListDemo} from '../../pages/Products/productsPage'
import {CartDemo} from '../../pages/Cart/cartPage'

let productPage: ProductListDemo
let cartPage: CartDemo

When('I add a product to the cart', async function (this: CustomWorld){
    productPage = new ProductListDemo(this.page)
    await productPage.addProduct()
})

When('I go to checkout', async function (this: CustomWorld) {
    productPage = new ProductListDemo(this.page)
    await productPage.clickCart()

    cartPage = new CartDemo(this.page)
    await cartPage.clickCheckout()
})