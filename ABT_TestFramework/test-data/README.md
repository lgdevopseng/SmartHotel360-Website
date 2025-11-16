# Test Data Directory

This directory contains test data files used by the ABT test framework.

## Files

### order-test-data.json
Contains all test data for order placement scenarios including:
- User credentials (valid and invalid)
- Product information (single and multiple items)
- Shipping addresses (complete and incomplete)
- Billing addresses
- Payment information (valid and invalid)
- Shipping methods
- Expected results and validation patterns
- Test configuration settings

## Data Structure

### Users
- **validUser**: Valid credentials for successful login
- **invalidUser**: Invalid credentials for negative testing

### Products
- **singleItem**: Data for single product order tests
- **multipleItems**: Array of products for multi-item order tests

### Addresses
- **shippingAddress**: Complete shipping address with all required fields
- **billingAddress**: Billing address with option to use same as shipping
- **incomplete**: Incomplete address for negative testing

### Payment Information
- **paymentInfo**: Valid payment card details
- **invalid**: Invalid payment details for negative testing

### Configuration
- **shippingMethod**: Preferred shipping method
- **expectedResults**: Expected outcomes for validation
- **testConfiguration**: Test execution settings

## Usage

Test modules import this data file:
```javascript
const testData = require('../test-data/order-test-data.json');

// Access user data
const username = testData.users.validUser.username;

// Access product data
const product = testData.products.singleItem;

// Access shipping address
const address = testData.shippingAddress;
```

## Customization

Modify the values in `order-test-data.json` to match your test environment:
1. Update user credentials
2. Change product names and search terms
3. Modify address information
4. Update payment details (use test card numbers)
5. Adjust expected results based on your application

## Security Note

⚠️ **Important**: Never commit real payment information or production credentials to version control. Use test data only.
