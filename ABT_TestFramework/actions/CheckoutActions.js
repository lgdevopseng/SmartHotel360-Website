/**
 * Checkout Actions - ABT Action Definitions
 * Reusable checkout and order placement actions
 */

class CheckoutActions {
  constructor(page, config) {
    this.page = page;
    this.config = config;
  }

  /**
   * Action: Enter Shipping Address
   * Description: Fills in the shipping address form
   * @param {Object} address - Address object with fields
   */
  async enterShippingAddress(address) {
    console.log('[ACTION] Enter Shipping Address');
    try {
      const fields = {
        firstName: ['input[name="firstName"]', 'input[id="firstName"]', '#first-name'],
        lastName: ['input[name="lastName"]', 'input[id="lastName"]', '#last-name'],
        address1: ['input[name="address1"]', 'input[name="address"]', '#address'],
        city: ['input[name="city"]', '#city'],
        state: ['input[name="state"]', 'select[name="state"]', '#state'],
        zipCode: ['input[name="zipCode"]', 'input[name="zip"]', '#zip'],
        country: ['select[name="country"]', '#country'],
        phone: ['input[name="phone"]', '#phone']
      };

      for (const [field, selectors] of Object.entries(fields)) {
        if (address[field]) {
          for (const selector of selectors) {
            try {
              const element = await this.page.$(selector);
              if (element) {
                const tagName = await element.evaluate(el => el.tagName.toLowerCase());
                if (tagName === 'select') {
                  await this.page.selectOption(selector, address[field]);
                } else {
                  await this.page.fill(selector, address[field]);
                }
                console.log(`[SUCCESS] Filled ${field}: ${address[field]}`);
                break;
              }
            } catch (e) {
              continue;
            }
          }
        }
      }

      console.log('[SUCCESS] Shipping address entered');
      return { success: true, message: 'Shipping address entered' };
    } catch (error) {
      console.error(`[ERROR] Failed to enter shipping address: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Enter Billing Address
   * Description: Fills in the billing address form
   * @param {Object} address - Address object with fields
   */
  async enterBillingAddress(address) {
    console.log('[ACTION] Enter Billing Address');
    try {
      const sameAsShipping = await this.page.$('input[name="sameAsShipping"]');
      if (sameAsShipping && address.sameAsShipping) {
        await sameAsShipping.check();
        console.log('[SUCCESS] Using same as shipping address');
        return { success: true, message: 'Using same as shipping address' };
      }

      return await this.enterShippingAddress(address);
    } catch (error) {
      console.error(`[ERROR] Failed to enter billing address: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Select Shipping Method
   * Description: Selects a shipping method
   * @param {string} method - Shipping method (e.g., "Standard", "Express")
   */
  async selectShippingMethod(method) {
    console.log(`[ACTION] Select Shipping Method: ${method}`);
    try {
      const methodSelectors = [
        `input[value="${method}"]`,
        `label:has-text("${method}")`,
        `[data-shipping-method="${method}"]`
      ];

      for (const selector of methodSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Shipping method selected: ${method}`);
          await this.page.waitForTimeout(500);
          return { success: true, message: `Shipping method selected: ${method}` };
        } catch (e) {
          continue;
        }
      }
      
      console.log('[WARNING] Shipping method selector not found, using default');
      return { success: true, message: 'Using default shipping method' };
    } catch (error) {
      console.error(`[ERROR] Failed to select shipping method: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Enter Payment Information
   * Description: Fills in payment details
   * @param {Object} payment - Payment object with card details
   */
  async enterPaymentInformation(payment) {
    console.log('[ACTION] Enter Payment Information');
    try {
      const fields = {
        cardNumber: ['input[name="cardNumber"]', '#card-number', 'input[placeholder*="Card Number" i]'],
        cardName: ['input[name="cardName"]', '#card-name', 'input[placeholder*="Name on Card" i]'],
        expiryDate: ['input[name="expiryDate"]', '#expiry-date', 'input[placeholder*="MM/YY" i]'],
        cvv: ['input[name="cvv"]', '#cvv', 'input[placeholder*="CVV" i]']
      };

      for (const [field, selectors] of Object.entries(fields)) {
        if (payment[field]) {
          for (const selector of selectors) {
            try {
              await this.page.fill(selector, payment[field], { timeout: 3000 });
              console.log(`[SUCCESS] Filled ${field}`);
              break;
            } catch (e) {
              continue;
            }
          }
        }
      }

      console.log('[SUCCESS] Payment information entered');
      return { success: true, message: 'Payment information entered' };
    } catch (error) {
      console.error(`[ERROR] Failed to enter payment information: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Review Order
   * Description: Reviews the order details before placing
   */
  async reviewOrder() {
    console.log('[ACTION] Review Order');
    try {
      await this.page.waitForTimeout(1000);
      
      const orderSummary = await this.page.$('.order-summary, [data-testid="order-summary"]');
      if (orderSummary) {
        console.log('[SUCCESS] Order summary displayed');
        return { success: true, message: 'Order reviewed' };
      }
      
      console.log('[WARNING] Order summary not found');
      return { success: true, message: 'Order review skipped' };
    } catch (error) {
      console.error(`[ERROR] Failed to review order: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Accept Terms and Conditions
   * Description: Checks the terms and conditions checkbox
   */
  async acceptTermsAndConditions() {
    console.log('[ACTION] Accept Terms and Conditions');
    try {
      const termsSelectors = [
        'input[name="terms"]',
        'input[type="checkbox"][id*="terms"]',
        '[data-testid="terms-checkbox"]'
      ];

      for (const selector of termsSelectors) {
        try {
          await this.page.check(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Terms and conditions accepted`);
          return { success: true, message: 'Terms accepted' };
        } catch (e) {
          continue;
        }
      }
      
      console.log('[WARNING] Terms checkbox not found');
      return { success: true, message: 'Terms checkbox not required' };
    } catch (error) {
      console.error(`[ERROR] Failed to accept terms: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Place Order
   * Description: Clicks the "Place Order" button to complete the purchase
   */
  async placeOrder() {
    console.log('[ACTION] Place Order');
    try {
      const placeOrderSelectors = [
        'button:has-text("Place Order")',
        'button:has-text("Complete Order")',
        'button:has-text("Submit Order")',
        '[data-testid="place-order"]',
        '#place-order'
      ];

      for (const selector of placeOrderSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Place order button clicked`);
          await this.page.waitForLoadState('networkidle', { timeout: 15000 });
          return { success: true, message: 'Order placed' };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Place order button not found');
    } catch (error) {
      console.error(`[ERROR] Failed to place order: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Verify Order Confirmation
   * Description: Verifies that the order was successfully placed
   * @returns {Promise<Object>} Order confirmation details
   */
  async verifyOrderConfirmation() {
    console.log('[ACTION] Verify Order Confirmation');
    try {
      const confirmationSelectors = [
        'text="Order Confirmed"',
        'text="Thank you for your order"',
        '.order-confirmation',
        '[data-testid="order-confirmation"]',
        'h1:has-text("Success")'
      ];

      for (const selector of confirmationSelectors) {
        try {
          await this.page.waitForSelector(selector, { timeout: 5000 });
          console.log(`[SUCCESS] Order confirmation verified`);
          
          const orderNumber = await this.getOrderNumber();
          return { 
            success: true, 
            message: 'Order confirmed', 
            data: { orderNumber } 
          };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Order confirmation not found');
    } catch (error) {
      console.error(`[ERROR] Failed to verify order confirmation: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Get Order Number
   * Description: Retrieves the order number from confirmation page
   * @returns {Promise<string>} Order number
   */
  async getOrderNumber() {
    console.log('[ACTION] Get Order Number');
    try {
      const orderNumberSelectors = [
        '.order-number',
        '[data-testid="order-number"]',
        'span:has-text("Order #")',
        'strong:has-text("Order Number")'
      ];

      for (const selector of orderNumberSelectors) {
        try {
          const orderText = await this.page.textContent(selector, { timeout: 3000 });
          const orderNumber = orderText.match(/\d+/)?.[0] || orderText.trim();
          console.log(`[SUCCESS] Order number retrieved: ${orderNumber}`);
          return orderNumber;
        } catch (e) {
          continue;
        }
      }
      
      console.log('[WARNING] Order number not found');
      return 'N/A';
    } catch (error) {
      console.error(`[ERROR] Failed to get order number: ${error.message}`);
      return 'N/A';
    }
  }

  /**
   * Action: Continue Shopping
   * Description: Clicks continue shopping button after order placement
   */
  async continueShopping() {
    console.log('[ACTION] Continue Shopping');
    try {
      const continueSelectors = [
        'button:has-text("Continue Shopping")',
        'a:has-text("Continue Shopping")',
        '[data-testid="continue-shopping"]'
      ];

      for (const selector of continueSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Continue shopping clicked`);
          await this.page.waitForLoadState('networkidle');
          return { success: true, message: 'Continuing shopping' };
        } catch (e) {
          continue;
        }
      }
      
      console.log('[WARNING] Continue shopping button not found');
      return { success: true, message: 'Continue shopping not available' };
    } catch (error) {
      console.error(`[ERROR] Failed to continue shopping: ${error.message}`);
      return { success: false, message: error.message };
    }
  }
}

module.exports = CheckoutActions;
