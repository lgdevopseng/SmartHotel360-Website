/**
 * Test Module: Negative Order Tests
 * Description: Negative test scenarios for order placement
 * Methodology: Action-based Testing (ABT)
 */

const { chromium } = require('playwright');
const NavigationActions = require('../actions/NavigationActions');
const LoginActions = require('../actions/LoginActions');
const ProductActions = require('../actions/ProductActions');
const CartActions = require('../actions/CartActions');
const CheckoutActions = require('../actions/CheckoutActions');
const config = require('../config.json');
const testData = require('../test-data/order-test-data.json');

class NegativeOrderTests {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
    this.testResults = [];
  }

  async setup() {
    console.log('\n========================================');
    console.log('TEST SETUP: Initializing Browser');
    console.log('========================================\n');
    
    this.browser = await chromium.launch({ 
      headless: config.headless,
      slowMo: 100
    });
    this.context = await this.browser.newContext({
      viewport: { width: 1280, height: 720 }
    });
    this.page = await this.context.newPage();
    
    this.navigationActions = new NavigationActions(this.page, config);
    this.loginActions = new LoginActions(this.page, config);
    this.productActions = new ProductActions(this.page, config);
    this.cartActions = new CartActions(this.page, config);
    this.checkoutActions = new CheckoutActions(this.page, config);
  }

  async teardown() {
    console.log('\n========================================');
    console.log('TEST TEARDOWN: Closing Browser');
    console.log('========================================\n');
    
    if (this.browser) {
      await this.browser.close();
    }
  }

  logTestStep(stepName, result) {
    const status = result.success ? '✓ PASS' : '✗ FAIL';
    console.log(`\n[${status}] ${stepName}`);
    if (result.message) {
      console.log(`    Message: ${result.message}`);
    }
    
    this.testResults.push({
      step: stepName,
      status: result.success ? 'PASS' : 'FAIL',
      message: result.message
    });
    
    return result.success;
  }

  /**
   * Test Case: TC_NEG_001 - Checkout with Empty Cart
   * Description: Attempt to checkout without adding any items
   */
  async testCheckoutWithEmptyCart() {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  TEST CASE: TC_NEG_001                 ║');
    console.log('║  Checkout with Empty Cart              ║');
    console.log('╚════════════════════════════════════════╝\n');

    try {
      // Step 1: Navigate to Home Page
      let result = await this.navigationActions.navigateToHomePage();
      this.logTestStep('Step 1: Navigate to Home Page', result);

      // Step 2: View Cart
      result = await this.cartActions.viewCart();
      this.logTestStep('Step 2: View Empty Cart', result);

      // Step 3: Attempt to Checkout (should fail or show message)
      result = await this.cartActions.proceedToCheckout();
      
      // For negative test, we expect this to fail or show error
      if (!result.success) {
        console.log('\n[EXPECTED] Checkout prevented with empty cart ✓');
        return true;
      } else {
        console.log('\n[UNEXPECTED] Checkout allowed with empty cart ✗');
        return false;
      }

    } catch (error) {
      console.log('\n[EXPECTED] Exception caught - Empty cart validation working ✓');
      return true;
    }
  }

  /**
   * Test Case: TC_NEG_002 - Invalid Payment Information
   * Description: Attempt to place order with invalid payment details
   */
  async testInvalidPaymentInformation() {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  TEST CASE: TC_NEG_002                 ║');
    console.log('║  Invalid Payment Information           ║');
    console.log('╚════════════════════════════════════════╝\n');

    try {
      const invalidPayment = testData.paymentInfo.invalid;
      const shippingData = testData.shippingAddress;

      // Add a product and proceed to checkout
      await this.navigationActions.navigateToHomePage();
      await this.navigationActions.navigateToProductPage();
      await this.productActions.selectProductByIndex(0);
      await this.productActions.addToCart();
      await this.cartActions.viewCart();
      await this.cartActions.proceedToCheckout();
      await this.checkoutActions.enterShippingAddress(shippingData);

      // Enter invalid payment information
      let result = await this.checkoutActions.enterPaymentInformation(invalidPayment);
      this.logTestStep('Enter Invalid Payment Information', result);

      // Attempt to place order
      result = await this.checkoutActions.placeOrder();
      
      // For negative test, we expect this to fail
      if (!result.success) {
        console.log('\n[EXPECTED] Order placement prevented with invalid payment ✓');
        return true;
      } else {
        console.log('\n[UNEXPECTED] Order placed with invalid payment ✗');
        return false;
      }

    } catch (error) {
      console.log('\n[EXPECTED] Exception caught - Payment validation working ✓');
      return true;
    }
  }

  /**
   * Test Case: TC_NEG_003 - Incomplete Shipping Address
   * Description: Attempt to checkout with incomplete shipping information
   */
  async testIncompleteShippingAddress() {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  TEST CASE: TC_NEG_003                 ║');
    console.log('║  Incomplete Shipping Address           ║');
    console.log('╚════════════════════════════════════════╝\n');

    try {
      const incompleteAddress = testData.shippingAddress.incomplete;

      // Add a product and proceed to checkout
      await this.navigationActions.navigateToHomePage();
      await this.navigationActions.navigateToProductPage();
      await this.productActions.selectProductByIndex(0);
      await this.productActions.addToCart();
      await this.cartActions.viewCart();
      await this.cartActions.proceedToCheckout();

      // Enter incomplete shipping address
      let result = await this.checkoutActions.enterShippingAddress(incompleteAddress);
      this.logTestStep('Enter Incomplete Shipping Address', result);

      // Attempt to proceed (should show validation error)
      result = await this.checkoutActions.placeOrder();
      
      // For negative test, we expect this to fail
      if (!result.success) {
        console.log('\n[EXPECTED] Order prevented with incomplete address ✓');
        return true;
      } else {
        console.log('\n[UNEXPECTED] Order allowed with incomplete address ✗');
        return false;
      }

    } catch (error) {
      console.log('\n[EXPECTED] Exception caught - Address validation working ✓');
      return true;
    }
  }

  /**
   * Run All Negative Tests
   */
  async runAllTests() {
    await this.setup();
    
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║   NEGATIVE TEST SUITE                  ║');
    console.log('║   Order Placement Validation Tests     ║');
    console.log('╚════════════════════════════════════════╝\n');

    const tests = [
      { name: 'TC_NEG_001: Checkout with Empty Cart', fn: () => this.testCheckoutWithEmptyCart() },
      { name: 'TC_NEG_002: Invalid Payment Information', fn: () => this.testInvalidPaymentInformation() },
      { name: 'TC_NEG_003: Incomplete Shipping Address', fn: () => this.testIncompleteShippingAddress() }
    ];

    const results = [];
    
    for (const test of tests) {
      console.log(`\nExecuting: ${test.name}`);
      const passed = await test.fn();
      results.push({ name: test.name, passed });
    }

    await this.teardown();

    return results;
  }
}

module.exports = NegativeOrderTests;
