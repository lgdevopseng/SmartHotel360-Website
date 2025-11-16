/**
 * Cart Actions - ABT Action Definitions
 * Reusable shopping cart actions
 */

class CartActions {
  constructor(page, config) {
    this.page = page;
    this.config = config;
  }

  /**
   * Action: View Cart
   * Description: Opens the shopping cart
   */
  async viewCart() {
    console.log('[ACTION] View Cart');
    try {
      const cartSelectors = [
        '[data-testid="cart-icon"]',
        '.cart-icon',
        'a[href*="cart"]',
        'button:has-text("Cart")',
        '#cart'
      ];

      for (const selector of cartSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Cart opened using selector: ${selector}`);
          await this.page.waitForLoadState('networkidle');
          return { success: true, message: 'Cart opened' };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Cart icon/button not found');
    } catch (error) {
      console.error(`[ERROR] Failed to view cart: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Verify Cart Contains Product
   * Description: Verifies that a specific product is in the cart
   * @param {string} productName - Name of the product to verify
   */
  async verifyCartContainsProduct(productName) {
    console.log(`[ACTION] Verify Cart Contains Product: ${productName}`);
    try {
      await this.page.waitForSelector(`text="${productName}"`, { timeout: 5000 });
      console.log(`[SUCCESS] Product "${productName}" found in cart`);
      return { success: true, message: `Product "${productName}" found in cart` };
    } catch (error) {
      console.error(`[ERROR] Product "${productName}" not found in cart: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Get Cart Item Count
   * Description: Gets the number of items in the cart
   * @returns {Promise<number>} Number of items in cart
   */
  async getCartItemCount() {
    console.log('[ACTION] Get Cart Item Count');
    try {
      const countSelectors = [
        '.cart-count',
        '[data-testid="cart-count"]',
        '.cart-badge',
        '.cart-quantity'
      ];

      for (const selector of countSelectors) {
        try {
          const count = await this.page.textContent(selector, { timeout: 3000 });
          const itemCount = parseInt(count.trim());
          console.log(`[SUCCESS] Cart item count: ${itemCount}`);
          return { success: true, message: 'Cart count retrieved', data: itemCount };
        } catch (e) {
          continue;
        }
      }
      
      console.log('[WARNING] Cart count not found, assuming 0');
      return { success: true, message: 'Cart count assumed 0', data: 0 };
    } catch (error) {
      console.error(`[ERROR] Failed to get cart count: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Update Cart Item Quantity
   * Description: Updates the quantity of an item in the cart
   * @param {string} productName - Name of the product
   * @param {number} quantity - New quantity
   */
  async updateCartItemQuantity(productName, quantity) {
    console.log(`[ACTION] Update Cart Item Quantity: ${productName} to ${quantity}`);
    try {
      const quantityInput = await this.page.$(`input[name*="quantity"]`);
      if (quantityInput) {
        await quantityInput.fill(quantity.toString());
        await this.page.click('button:has-text("Update")');
        await this.page.waitForTimeout(1000);
        console.log(`[SUCCESS] Cart item quantity updated to ${quantity}`);
        return { success: true, message: `Quantity updated to ${quantity}` };
      }
      throw new Error('Quantity input not found');
    } catch (error) {
      console.error(`[ERROR] Failed to update quantity: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Remove Item from Cart
   * Description: Removes an item from the cart
   * @param {string} productName - Name of the product to remove
   */
  async removeItemFromCart(productName) {
    console.log(`[ACTION] Remove Item from Cart: ${productName}`);
    try {
      const removeSelectors = [
        'button:has-text("Remove")',
        '[data-testid="remove-item"]',
        '.remove-button',
        'a:has-text("Remove")'
      ];

      for (const selector of removeSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Item removed from cart`);
          await this.page.waitForTimeout(1000);
          return { success: true, message: 'Item removed from cart' };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Remove button not found');
    } catch (error) {
      console.error(`[ERROR] Failed to remove item: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Get Cart Total
   * Description: Gets the total price of items in the cart
   * @returns {Promise<string>} Cart total price
   */
  async getCartTotal() {
    console.log('[ACTION] Get Cart Total');
    try {
      const totalSelectors = [
        '.cart-total',
        '[data-testid="cart-total"]',
        '.total-price',
        'span:has-text("Total")'
      ];

      for (const selector of totalSelectors) {
        try {
          const total = await this.page.textContent(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Cart total: ${total}`);
          return { success: true, message: 'Cart total retrieved', data: total.trim() };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Cart total not found');
    } catch (error) {
      console.error(`[ERROR] Failed to get cart total: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Proceed to Checkout
   * Description: Clicks the checkout button from cart
   */
  async proceedToCheckout() {
    console.log('[ACTION] Proceed to Checkout');
    try {
      const checkoutSelectors = [
        'button:has-text("Checkout")',
        'button:has-text("Proceed to Checkout")',
        'a:has-text("Checkout")',
        '[data-testid="checkout-button"]',
        '#checkout-button'
      ];

      for (const selector of checkoutSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Proceeding to checkout`);
          await this.page.waitForLoadState('networkidle');
          return { success: true, message: 'Proceeding to checkout' };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Checkout button not found');
    } catch (error) {
      console.error(`[ERROR] Failed to proceed to checkout: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Clear Cart
   * Description: Removes all items from the cart
   */
  async clearCart() {
    console.log('[ACTION] Clear Cart');
    try {
      const clearSelectors = [
        'button:has-text("Clear Cart")',
        'button:has-text("Empty Cart")',
        '[data-testid="clear-cart"]'
      ];

      for (const selector of clearSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Cart cleared`);
          await this.page.waitForTimeout(1000);
          return { success: true, message: 'Cart cleared' };
        } catch (e) {
          continue;
        }
      }
      
      console.log('[WARNING] Clear cart button not found');
      return { success: true, message: 'Clear cart not available' };
    } catch (error) {
      console.error(`[ERROR] Failed to clear cart: ${error.message}`);
      return { success: false, message: error.message };
    }
  }
}

module.exports = CartActions;
