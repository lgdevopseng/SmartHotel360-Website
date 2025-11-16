/**
 * Test Module: Place Order Test
 * Description: Complete end-to-end test for placing an item order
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

class PlaceOrderTest {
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
    if (result.data) {
      console.log(`    Data: ${JSON.stringify(result.data)}`);
    }
    
    this.testResults.push({
      step: stepName,
      status: result.success ? 'PASS' : 'FAIL',
      message: result.message,
      data: result.data
    });
    
    return result.success;
  }

  /**
   * Test Case: TC_001 - Place Single Item Order
   * Description: Complete flow to place an order for a single item
   */
  async testPlaceSingleItemOrder() {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  TEST CASE: TC_001                     ║');
    console.log('║  Place Single Item Order               ║');
    console.log('╚════════════════════════════════════════╝\n');

    try {
      const userData = testData.users.validUser;
      const productData = testData.products.singleItem;
      const shippingData = testData.shippingAddress;
      const paymentData = testData.paymentInfo;

      // Step 1: Navigate to Home Page
      let result = await this.navigationActions.navigateToHomePage();
      if (!this.logTestStep('Step 1: Navigate to Home Page', result)) return false;

      // Step 2: Login (if required)
      if (userData.username && userData.password) {
        result = await this.loginActions.login(userData.username, userData.password);
        this.logTestStep('Step 2: Login to Application', result);
        
        result = await this.loginActions.verifyLoginSuccess();
        this.logTestStep('Step 2.1: Verify Login Success', result);
      }

      // Step 3: Navigate to Product Page
      result = await this.navigationActions.navigateToProductPage();
      if (!this.logTestStep('Step 3: Navigate to Product Page', result)) {
        console.log('[INFO] Continuing from home page...');
      }

      // Step 4: Search for Product (if search term provided)
      if (productData.searchTerm) {
        result = await this.productActions.searchProduct(productData.searchTerm);
        this.logTestStep('Step 4: Search for Product', result);
      }

      // Step 5: Select Product
      if (productData.name) {
        result = await this.productActions.selectProductByName(productData.name);
      } else {
        result = await this.productActions.selectProductByIndex(0);
      }
      if (!this.logTestStep('Step 5: Select Product', result)) return false;

      // Step 6: Select Quantity
      if (productData.quantity > 1) {
        result = await this.productActions.selectProductQuantity(productData.quantity);
        this.logTestStep('Step 6: Select Product Quantity', result);
      }

      // Step 7: Add to Cart
      result = await this.productActions.addToCart();
      if (!this.logTestStep('Step 7: Add Product to Cart', result)) return false;

      // Step 8: Verify Product Added
      result = await this.productActions.verifyProductAddedToCart();
      this.logTestStep('Step 8: Verify Product Added to Cart', result);

      // Step 9: View Cart
      result = await this.cartActions.viewCart();
      if (!this.logTestStep('Step 9: View Shopping Cart', result)) return false;

      // Step 10: Verify Cart Contains Product
      if (productData.name) {
        result = await this.cartActions.verifyCartContainsProduct(productData.name);
        this.logTestStep('Step 10: Verify Cart Contains Product', result);
      }

      // Step 11: Proceed to Checkout
      result = await this.cartActions.proceedToCheckout();
      if (!this.logTestStep('Step 11: Proceed to Checkout', result)) return false;

      // Step 12: Enter Shipping Address
      result = await this.checkoutActions.enterShippingAddress(shippingData);
      if (!this.logTestStep('Step 12: Enter Shipping Address', result)) return false;

      // Step 13: Select Shipping Method
      if (testData.shippingMethod) {
        result = await this.checkoutActions.selectShippingMethod(testData.shippingMethod);
        this.logTestStep('Step 13: Select Shipping Method', result);
      }

      // Step 14: Enter Payment Information
      result = await this.checkoutActions.enterPaymentInformation(paymentData);
      if (!this.logTestStep('Step 14: Enter Payment Information', result)) return false;

      // Step 15: Accept Terms and Conditions
      result = await this.checkoutActions.acceptTermsAndConditions();
      this.logTestStep('Step 15: Accept Terms and Conditions', result);

      // Step 16: Review Order
      result = await this.checkoutActions.reviewOrder();
      this.logTestStep('Step 16: Review Order', result);

      // Step 17: Place Order
      result = await this.checkoutActions.placeOrder();
      if (!this.logTestStep('Step 17: Place Order', result)) return false;

      // Step 18: Verify Order Confirmation
      result = await this.checkoutActions.verifyOrderConfirmation();
      if (!this.logTestStep('Step 18: Verify Order Confirmation', result)) return false;

      console.log('\n╔════════════════════════════════════════╗');
      console.log('║  TEST RESULT: PASSED ✓                 ║');
      console.log('╚════════════════════════════════════════╝\n');
      
      return true;

    } catch (error) {
      console.error(`\n[ERROR] Test failed with exception: ${error.message}`);
      console.error(error.stack);
      
      console.log('\n╔════════════════════════════════════════╗');
      console.log('║  TEST RESULT: FAILED ✗                 ║');
      console.log('╚════════════════════════════════════════╝\n');
      
      return false;
    }
  }

  /**
   * Test Case: TC_002 - Place Multiple Items Order
   * Description: Place an order with multiple different items
   */
  async testPlaceMultipleItemsOrder() {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║  TEST CASE: TC_002                     ║');
    console.log('║  Place Multiple Items Order            ║');
    console.log('╚════════════════════════════════════════╝\n');

    try {
      const userData = testData.users.validUser;
      const products = testData.products.multipleItems;
      const shippingData = testData.shippingAddress;
      const paymentData = testData.paymentInfo;

      // Step 1: Navigate to Home Page
      let result = await this.navigationActions.navigateToHomePage();
      if (!this.logTestStep('Step 1: Navigate to Home Page', result)) return false;

      // Step 2: Login (if required)
      if (userData.username && userData.password) {
        result = await this.loginActions.login(userData.username, userData.password);
        this.logTestStep('Step 2: Login to Application', result);
      }

      // Step 3-N: Add Multiple Products to Cart
      for (let i = 0; i < products.length; i++) {
        const product = products[i];
        
        result = await this.navigationActions.navigateToProductPage();
        this.logTestStep(`Step ${3 + i * 3}: Navigate to Product Page`, result);

        if (product.searchTerm) {
          result = await this.productActions.searchProduct(product.searchTerm);
          this.logTestStep(`Step ${3 + i * 3 + 1}: Search for Product ${i + 1}`, result);
        }

        if (product.name) {
          result = await this.productActions.selectProductByName(product.name);
        } else {
          result = await this.productActions.selectProductByIndex(i);
        }
        this.logTestStep(`Step ${3 + i * 3 + 2}: Select Product ${i + 1}`, result);

        result = await this.productActions.addToCart();
        this.logTestStep(`Step ${3 + i * 3 + 3}: Add Product ${i + 1} to Cart`, result);
      }

      // Continue with checkout process
      result = await this.cartActions.viewCart();
      if (!this.logTestStep('View Shopping Cart', result)) return false;

      result = await this.cartActions.proceedToCheckout();
      if (!this.logTestStep('Proceed to Checkout', result)) return false;

      result = await this.checkoutActions.enterShippingAddress(shippingData);
      if (!this.logTestStep('Enter Shipping Address', result)) return false;

      result = await this.checkoutActions.enterPaymentInformation(paymentData);
      if (!this.logTestStep('Enter Payment Information', result)) return false;

      result = await this.checkoutActions.placeOrder();
      if (!this.logTestStep('Place Order', result)) return false;

      result = await this.checkoutActions.verifyOrderConfirmation();
      if (!this.logTestStep('Verify Order Confirmation', result)) return false;

      console.log('\n╔════════════════════════════════════════╗');
      console.log('║  TEST RESULT: PASSED ✓                 ║');
      console.log('╚════════════════════════════════════════╝\n');
      
      return true;

    } catch (error) {
      console.error(`\n[ERROR] Test failed with exception: ${error.message}`);
      
      console.log('\n╔════════════════════════════════════════╗');
      console.log('║  TEST RESULT: FAILED ✗                 ║');
      console.log('╚════════════════════════════════════════╝\n');
      
      return false;
    }
  }

  /**
   * Generate Test Report
   */
  generateReport() {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║         TEST EXECUTION REPORT          ║');
    console.log('╚════════════════════════════════════════╝\n');

    const passed = this.testResults.filter(r => r.status === 'PASS').length;
    const failed = this.testResults.filter(r => r.status === 'FAIL').length;
    const total = this.testResults.length;

    console.log(`Total Steps: ${total}`);
    console.log(`Passed: ${passed} ✓`);
    console.log(`Failed: ${failed} ✗`);
    console.log(`Success Rate: ${((passed / total) * 100).toFixed(2)}%\n`);

    console.log('Detailed Results:');
    console.log('─────────────────────────────────────────\n');
    
    this.testResults.forEach((result, index) => {
      const icon = result.status === 'PASS' ? '✓' : '✗';
      console.log(`${index + 1}. [${icon}] ${result.step}`);
      if (result.message) {
        console.log(`   ${result.message}`);
      }
    });

    console.log('\n');
  }

  /**
   * Run All Tests
   */
  async runAllTests() {
    await this.setup();
    
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║   ACTION-BASED TESTING FRAMEWORK       ║');
    console.log('║   Order Placement Test Suite           ║');
    console.log('╚════════════════════════════════════════╝\n');

    const tests = [
      { name: 'TC_001: Place Single Item Order', fn: () => this.testPlaceSingleItemOrder() }
      // Uncomment to run multiple items test
      // { name: 'TC_002: Place Multiple Items Order', fn: () => this.testPlaceMultipleItemsOrder() }
    ];

    const results = [];
    
    for (const test of tests) {
      console.log(`\nExecuting: ${test.name}`);
      const passed = await test.fn();
      results.push({ name: test.name, passed });
    }

    this.generateReport();
    
    await this.teardown();

    return results;
  }
}

module.exports = PlaceOrderTest;
