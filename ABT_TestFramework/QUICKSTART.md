# Quick Start Guide
## ABT Order Placement Test Framework

Get started with the Action-Based Testing framework in 5 minutes!

## 🚀 Quick Setup

### 1. Install Dependencies
```bash
cd ABT_TestFramework
npm install
npx playwright install chromium
```

### 2. Configure (Optional)
Edit `config.json` if needed:
- Change `headless: false` to see the browser in action
- Update `baseUrl` if testing a different site

### 3. Update Test Data
Edit `test-data/order-test-data.json`:
- Update user credentials
- Modify product names to match your site
- Adjust shipping and payment information

### 4. Run Tests
```bash
# Run all tests
npm test

# Run with HTML report
node test-runner.js --report

# Run in visible browser mode (set headless: false in config.json first)
npm test
```

## 📋 What Gets Tested?

### Complete Order Flow:
1. ✅ Navigate to website
2. ✅ Login (optional)
3. ✅ Search for products
4. ✅ Add items to cart
5. ✅ View cart
6. ✅ Proceed to checkout
7. ✅ Enter shipping address
8. ✅ Enter payment information
9. ✅ Place order
10. ✅ Verify order confirmation

## 🎯 Test Cases Included

### Positive Tests
- **TC_001**: Place single item order
- **TC_002**: Place multiple items order

### Negative Tests
- **TC_NEG_001**: Checkout with empty cart
- **TC_NEG_002**: Invalid payment information
- **TC_NEG_003**: Incomplete shipping address

## 📊 Understanding Results

### Console Output
```
[✓ PASS] Step 1: Navigate to Home Page
[✓ PASS] Step 2: Login to Application
[✓ PASS] Step 3: Add Product to Cart
...
```

### Summary Report
```
Total Test Cases: 1
Passed: 1 ✓
Failed: 0 ✗
Success Rate: 100%
```

## 🔧 Common Customizations

### Change Target Website
```json
// config.json
{
  "baseUrl": "https://your-website.com"
}
```

### Update Product Search
```json
// test-data/order-test-data.json
{
  "products": {
    "singleItem": {
      "searchTerm": "your-product-name"
    }
  }
}
```

### Modify User Credentials
```json
// test-data/order-test-data.json
{
  "users": {
    "validUser": {
      "username": "your-username",
      "password": "your-password"
    }
  }
}
```

## 🐛 Troubleshooting

### Tests Failing?
1. **Check selectors**: Website structure might be different
2. **Increase timeouts**: Edit `timeout` in `config.json`
3. **Run in visible mode**: Set `headless: false` to see what's happening
4. **Check test data**: Ensure product names and credentials are correct

### Element Not Found?
Actions use multiple selector strategies. If elements aren't found:
1. Inspect the website's HTML
2. Update selectors in action files
3. Add new selector patterns

### Slow Execution?
1. Reduce `slowMo` in test modules
2. Decrease wait times
3. Run in headless mode

## 📚 Next Steps

1. **Read Full Documentation**: Check `README.md` for detailed information
2. **Explore Actions**: Review action files in `actions/` directory
3. **Customize Tests**: Modify test modules in `test-modules/`
4. **Add New Tests**: Create new test cases using existing actions
5. **Generate Reports**: Use `--report` flag for HTML reports

## 💡 Pro Tips

- **Start Simple**: Run TC_001 first to verify setup
- **Use Visible Mode**: Set `headless: false` when developing tests
- **Check Logs**: Console output shows detailed execution steps
- **Reuse Actions**: Combine existing actions to create new test cases
- **Update Data**: Keep test data separate from test logic

## 🎓 Learning ABT

### Action-Based Testing Principles:
1. **Actions** = Reusable keywords (like "Add to Cart")
2. **Test Modules** = Combine actions into test scenarios
3. **Test Data** = Separate data from test logic

### Example Test Flow:
```javascript
// Using actions to create a test
await navigationActions.navigateToHomePage();
await productActions.searchProduct("laptop");
await productActions.addToCart();
await cartActions.proceedToCheckout();
await checkoutActions.placeOrder();
```

## 📞 Need Help?

1. Check `README.md` for detailed documentation
2. Review action implementations in `actions/` folder
3. Examine test examples in `test-modules/`
4. Enable verbose logging for debugging

---

**Ready to test? Run `npm test` and watch the magic happen! ✨**
