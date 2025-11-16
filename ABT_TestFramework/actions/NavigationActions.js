/**
 * Navigation Actions - ABT Action Definitions
 * Reusable navigation actions following Action-based Testing methodology
 */

class NavigationActions {
  constructor(page, config) {
    this.page = page;
    this.config = config;
  }

  /**
   * Action: Navigate to URL
   * Description: Opens a specified URL in the browser
   * @param {string} url - The URL to navigate to
   */
  async navigateToUrl(url) {
    console.log(`[ACTION] Navigate to URL: ${url}`);
    try {
      await this.page.goto(url, { 
        waitUntil: 'networkidle',
        timeout: this.config.timeout 
      });
      console.log(`[SUCCESS] Successfully navigated to ${url}`);
      return { success: true, message: `Navigated to ${url}` };
    } catch (error) {
      console.error(`[ERROR] Failed to navigate to ${url}: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Navigate to Home Page
   * Description: Opens the application home page
   */
  async navigateToHomePage() {
    console.log('[ACTION] Navigate to Home Page');
    return await this.navigateToUrl(this.config.baseUrl);
  }

  /**
   * Action: Navigate to Product Page
   * Description: Opens the products/catalog page
   */
  async navigateToProductPage() {
    console.log('[ACTION] Navigate to Product Page');
    const productUrl = `${this.config.baseUrl}/products`;
    return await this.navigateToUrl(productUrl);
  }

  /**
   * Action: Navigate to Cart
   * Description: Opens the shopping cart page
   */
  async navigateToCart() {
    console.log('[ACTION] Navigate to Cart');
    try {
      await this.page.click('[data-testid="cart-icon"], .cart-icon, a[href*="cart"]', { timeout: 5000 });
      await this.page.waitForLoadState('networkidle');
      console.log('[SUCCESS] Successfully navigated to cart');
      return { success: true, message: 'Navigated to cart' };
    } catch (error) {
      console.error(`[ERROR] Failed to navigate to cart: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Navigate to Checkout
   * Description: Opens the checkout page
   */
  async navigateToCheckout() {
    console.log('[ACTION] Navigate to Checkout');
    try {
      await this.page.click('button:has-text("Checkout"), a:has-text("Checkout"), [data-testid="checkout-button"]', { timeout: 5000 });
      await this.page.waitForLoadState('networkidle');
      console.log('[SUCCESS] Successfully navigated to checkout');
      return { success: true, message: 'Navigated to checkout' };
    } catch (error) {
      console.error(`[ERROR] Failed to navigate to checkout: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Go Back
   * Description: Navigates back to the previous page
   */
  async goBack() {
    console.log('[ACTION] Go Back');
    try {
      await this.page.goBack();
      await this.page.waitForLoadState('networkidle');
      console.log('[SUCCESS] Successfully navigated back');
      return { success: true, message: 'Navigated back' };
    } catch (error) {
      console.error(`[ERROR] Failed to go back: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Refresh Page
   * Description: Refreshes the current page
   */
  async refreshPage() {
    console.log('[ACTION] Refresh Page');
    try {
      await this.page.reload({ waitUntil: 'networkidle' });
      console.log('[SUCCESS] Successfully refreshed page');
      return { success: true, message: 'Page refreshed' };
    } catch (error) {
      console.error(`[ERROR] Failed to refresh page: ${error.message}`);
      return { success: false, message: error.message };
    }
  }
}

module.exports = NavigationActions;
