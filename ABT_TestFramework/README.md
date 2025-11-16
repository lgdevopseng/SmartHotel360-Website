# Action-Based Testing (ABT) Framework
## Order Placement Automation Tests for demo.testarchitect.com

This is a comprehensive test automation framework following the **Action-Based Testing (ABT)** methodology for testing order placement functionality on demo.testarchitect.com.

## 📋 Table of Contents
- [Overview](#overview)
- [Framework Structure](#framework-structure)
- [Action-Based Testing Methodology](#action-based-testing-methodology)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Cases](#test-cases)
- [Customization](#customization)
- [Reports](#reports)

## 🎯 Overview

This framework implements Action-based Testing (ABT), a keyword-driven testing approach that separates test logic into reusable actions. The framework is designed to test the complete order placement workflow including:

- User authentication
- Product search and selection
- Shopping cart management
- Checkout process
- Order confirmation

## 📁 Framework Structure

```
ABT_TestFramework/
├── actions/                      # Reusable action definitions (ABT Keywords)
│   ├── NavigationActions.js      # Navigation-related actions
│   ├── LoginActions.js           # Authentication actions
│   ├── ProductActions.js         # Product search and selection actions
│   ├── CartActions.js            # Shopping cart actions
│   └── CheckoutActions.js        # Checkout and payment actions
├── test-modules/                 # Test cases using actions
│   ├── PlaceOrderTest.js         # Positive test scenarios
│   └── NegativeOrderTests.js     # Negative test scenarios
├── test-data/                    # Test data files
│   ├── order-test-data.json      # Test data for all scenarios
│   └── README.md                 # Test data documentation
├── test-results/                 # Generated test reports (created at runtime)
├── config.json                   # Framework configuration
├── package.json                  # Node.js dependencies
├── test-runner.js                # Main test execution script
└── README.md                     # This file
```

## 🔑 Action-Based Testing Methodology

### What is ABT?

Action-Based Testing is a keyword-driven testing approach where:

1. **Actions** are reusable test operations (keywords) that perform specific tasks
2. **Test Modules** combine actions to create complete test scenarios
3. **Test Data** is separated from test logic for easy maintenance

### Benefits of ABT

- ✅ **Reusability**: Actions can be used across multiple test cases
- ✅ **Maintainability**: Changes to UI only require updating actions, not test cases
- ✅ **Readability**: Tests read like business workflows
- ✅ **Scalability**: Easy to add new test cases by combining existing actions
- ✅ **Separation of Concerns**: Test logic, data, and implementation are separated

### Action Categories

#### 1. Navigation Actions
- `navigateToUrl(url)` - Navigate to specific URL
- `navigateToHomePage()` - Go to home page
- `navigateToProductPage()` - Go to products page
- `navigateToCart()` - Open shopping cart
- `navigateToCheckout()` - Go to checkout page

#### 2. Login Actions
- `enterUsername(username)` - Enter username
- `enterPassword(password)` - Enter password
- `clickLoginButton()` - Click login button
- `login(username, password)` - Complete login flow
- `verifyLoginSuccess()` - Verify successful login
- `logout()` - Logout from application

#### 3. Product Actions
- `searchProduct(productName)` - Search for product
- `selectProductByName(name)` - Select product by name
- `selectProductByIndex(index)` - Select product by position
- `selectProductQuantity(quantity)` - Set product quantity
- `addToCart()` - Add product to cart
- `verifyProductAddedToCart()` - Verify addition success
- `getProductPrice()` - Get product price

#### 4. Cart Actions
- `viewCart()` - Open shopping cart
- `verifyCartContainsProduct(name)` - Verify product in cart
- `getCartItemCount()` - Get number of items
- `updateCartItemQuantity(name, qty)` - Update quantity
- `removeItemFromCart(name)` - Remove item
- `getCartTotal()` - Get total price
- `proceedToCheckout()` - Go to checkout
- `clearCart()` - Remove all items

#### 5. Checkout Actions
- `enterShippingAddress(address)` - Fill shipping address
- `enterBillingAddress(address)` - Fill billing address
- `selectShippingMethod(method)` - Choose shipping method
- `enterPaymentInformation(payment)` - Enter payment details
- `reviewOrder()` - Review order summary
- `acceptTermsAndConditions()` - Accept terms
- `placeOrder()` - Submit order
- `verifyOrderConfirmation()` - Verify order success
- `getOrderNumber()` - Get order number
- `continueShopping()` - Continue shopping

## 🚀 Installation

### Prerequisites
- Node.js 14 or higher
- npm or yarn package manager

### Setup Steps

1. **Navigate to the framework directory:**
```bash
cd ABT_TestFramework
```

2. **Install dependencies:**
```bash
npm install
```

This will install:
- Playwright (browser automation)
- Chalk (colored console output)

3. **Install Playwright browsers:**
```bash
npx playwright install
```

## ⚙️ Configuration

Edit `config.json` to customize framework settings:

```json
{
  "baseUrl": "https://demo.testarchitect.com",
  "browser": "chromium",           // chromium, firefox, or webkit
  "headless": true,                // true for headless, false to see browser
  "timeout": 30000,                // Default timeout in milliseconds
  "screenshotOnFailure": true,     // Capture screenshots on failure
  "retryAttempts": 2               // Number of retry attempts
}
```

## 🏃 Running Tests

### Run All Tests
```bash
npm test
```
or
```bash
node test-runner.js
```

### Run Specific Test Suite
```bash
# Run place order tests only
node test-runner.js --test place-order

# Run negative tests only
node test-runner.js --test negative

# Run all tests explicitly
node test-runner.js --test all
```

### Generate HTML Report
```bash
npm run test:report
```
or
```bash
node test-runner.js --report
```

### Show Help
```bash
node test-runner.js --help
```

## 📝 Test Cases

### Positive Test Cases

#### TC_001: Place Single Item Order
**Description**: Complete end-to-end flow to place an order for a single item

**Steps**:
1. Navigate to home page
2. Login (if required)
3. Navigate to product page
4. Search for product
5. Select product
6. Select quantity
7. Add to cart
8. Verify product added
9. View cart
10. Verify cart contains product
11. Proceed to checkout
12. Enter shipping address
13. Select shipping method
14. Enter payment information
15. Accept terms and conditions
16. Review order
17. Place order
18. Verify order confirmation

#### TC_002: Place Multiple Items Order
**Description**: Place an order with multiple different items

**Steps**:
1. Navigate to home page
2. Login
3. For each product:
   - Navigate to product page
   - Search for product
   - Select product
   - Add to cart
4. View cart
5. Proceed to checkout
6. Complete checkout process
7. Verify order confirmation

### Negative Test Cases

#### TC_NEG_001: Checkout with Empty Cart
**Description**: Attempt to checkout without adding any items
**Expected**: Checkout should be prevented or show error message

#### TC_NEG_002: Invalid Payment Information
**Description**: Attempt to place order with invalid payment details
**Expected**: Order placement should fail with validation error

#### TC_NEG_003: Incomplete Shipping Address
**Description**: Attempt to checkout with incomplete shipping information
**Expected**: Form validation should prevent order placement

## 🔧 Customization

### Adding New Actions

1. Create a new action file in `actions/` directory:
```javascript
class MyCustomActions {
  constructor(page, config) {
    this.page = page;
    this.config = config;
  }

  async myCustomAction(param) {
    console.log(`[ACTION] My Custom Action: ${param}`);
    try {
      // Your action implementation
      return { success: true, message: 'Action completed' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }
}

module.exports = MyCustomActions;
```

2. Import and use in test modules:
```javascript
const MyCustomActions = require('../actions/MyCustomActions');

// In test class
this.customActions = new MyCustomActions(this.page, config);

// Use in test
await this.customActions.myCustomAction('parameter');
```

### Adding New Test Cases

1. Create a new test module in `test-modules/`:
```javascript
const { chromium } = require('playwright');
const config = require('../config.json');

class MyNewTest {
  async testMyScenario() {
    // Your test implementation
  }
}

module.exports = MyNewTest;
```

2. Add to test runner in `test-runner.js`:
```javascript
const MyNewTest = require('./test-modules/MyNewTest');

async runMyNewTests() {
  const testSuite = new MyNewTest();
  const results = await testSuite.runAllTests();
  this.allResults.push(...results);
}
```

### Modifying Test Data

Edit `test-data/order-test-data.json` to update:
- User credentials
- Product information
- Shipping addresses
- Payment details
- Expected results

## 📊 Reports

### Console Output
Tests provide detailed console output with:
- Test execution progress
- Action-by-action results
- Pass/Fail status for each step
- Summary statistics

### HTML Report
Generate HTML reports with:
```bash
node test-runner.js --report
```

Reports include:
- Test execution summary
- Pass/fail statistics
- Success rate
- Execution time
- Detailed test results

Reports are saved in `test-results/` directory.

## 🎨 Action Design Principles

1. **Single Responsibility**: Each action performs one specific task
2. **Reusability**: Actions can be used in multiple test scenarios
3. **Error Handling**: All actions handle errors gracefully
4. **Logging**: Actions log their execution for debugging
5. **Return Values**: Actions return success/failure status with messages
6. **Flexibility**: Actions use multiple selectors for robustness

## 🔍 Debugging

### Run in Non-Headless Mode
Set `headless: false` in `config.json` to see browser actions

### Enable Screenshots
Set `screenshotOnFailure: true` in `config.json`

### Add Wait Times
Adjust timeouts in `config.json` or add waits in actions:
```javascript
await this.page.waitForTimeout(2000); // Wait 2 seconds
```

### Verbose Logging
Actions automatically log their execution. Check console output for details.

## 📚 Best Practices

1. **Keep Actions Atomic**: Each action should do one thing well
2. **Use Descriptive Names**: Action names should clearly describe what they do
3. **Separate Test Data**: Keep test data in separate files
4. **Handle Errors Gracefully**: Actions should not throw exceptions
5. **Use Multiple Selectors**: Provide fallback selectors for robustness
6. **Log Everything**: Log action execution for debugging
7. **Return Consistent Results**: Always return success/failure status

## 🤝 Contributing

To contribute to this framework:
1. Follow the ABT methodology
2. Maintain action atomicity
3. Add comprehensive logging
4. Update documentation
5. Test your changes

## 📄 License

MIT License - Feel free to use and modify this framework for your testing needs.

## 📞 Support

For issues or questions:
- Review the documentation
- Check action implementations
- Verify test data configuration
- Enable verbose logging for debugging

---

**Happy Testing! 🧪✨**
