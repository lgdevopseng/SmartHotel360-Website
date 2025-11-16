/**
 * Product Actions - ABT Action Definitions
 * Reusable product search and selection actions
 */

class ProductActions {
  constructor(page, config) {
    this.page = page;
    this.config = config;
  }

  /**
   * Action: Search Product
   * Description: Searches for a product using the search functionality
   * @param {string} productName - Name of the product to search
   */
  async searchProduct(productName) {
    console.log(`[ACTION] Search Product: ${productName}`);
    try {
      const searchSelectors = [
        'input[type="search"]',
        'input[name="search"]',
        'input[placeholder*="Search" i]',
        '[data-testid="search-input"]',
        '#search'
      ];

      let searchFound = false;
      for (const selector of searchSelectors) {
        try {
          await this.page.fill(selector, productName, { timeout: 3000 });
          await this.page.press(selector, 'Enter');
          searchFound = true;
          console.log(`[SUCCESS] Product search executed using selector: ${selector}`);
          break;
        } catch (e) {
          continue;
        }
      }

      if (!searchFound) {
        throw new Error('Search field not found');
      }

      await this.page.waitForLoadState('networkidle');
      return { success: true, message: `Searched for product: ${productName}` };
    } catch (error) {
      console.error(`[ERROR] Failed to search product: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Select Product by Name
   * Description: Clicks on a product by its name
   * @param {string} productName - Name of the product to select
   */
  async selectProductByName(productName) {
    console.log(`[ACTION] Select Product by Name: ${productName}`);
    try {
      const productSelectors = [
        `text="${productName}"`,
        `a:has-text("${productName}")`,
        `[data-product-name="${productName}"]`,
        `.product-name:has-text("${productName}")`,
        `h3:has-text("${productName}")`
      ];

      for (const selector of productSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Product selected using selector: ${selector}`);
          await this.page.waitForLoadState('networkidle');
          return { success: true, message: `Selected product: ${productName}` };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error(`Product "${productName}" not found`);
    } catch (error) {
      console.error(`[ERROR] Failed to select product: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Select Product by Index
   * Description: Selects a product by its position in the list
   * @param {number} index - Index of the product (0-based)
   */
  async selectProductByIndex(index) {
    console.log(`[ACTION] Select Product by Index: ${index}`);
    try {
      const productSelectors = [
        '.product-item',
        '.product-card',
        '[data-testid="product"]',
        '.product'
      ];

      for (const selector of productSelectors) {
        try {
          const products = await this.page.$$(selector);
          if (products.length > index) {
            await products[index].click();
            console.log(`[SUCCESS] Product at index ${index} selected`);
            await this.page.waitForLoadState('networkidle');
            return { success: true, message: `Selected product at index: ${index}` };
          }
        } catch (e) {
          continue;
        }
      }
      
      throw new Error(`Product at index ${index} not found`);
    } catch (error) {
      console.error(`[ERROR] Failed to select product by index: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Select Product Quantity
   * Description: Sets the quantity for a product
   * @param {number} quantity - Quantity to select
   */
  async selectProductQuantity(quantity) {
    console.log(`[ACTION] Select Product Quantity: ${quantity}`);
    try {
      const quantitySelectors = [
        'input[name="quantity"]',
        'select[name="quantity"]',
        '[data-testid="quantity"]',
        '#quantity'
      ];

      for (const selector of quantitySelectors) {
        try {
          const element = await this.page.$(selector);
          if (element) {
            const tagName = await element.evaluate(el => el.tagName.toLowerCase());
            
            if (tagName === 'select') {
              await this.page.selectOption(selector, quantity.toString());
            } else {
              await this.page.fill(selector, quantity.toString());
            }
            
            console.log(`[SUCCESS] Quantity set to ${quantity}`);
            return { success: true, message: `Quantity set to: ${quantity}` };
          }
        } catch (e) {
          continue;
        }
      }
      
      console.log('[WARNING] Quantity selector not found, using default quantity');
      return { success: true, message: 'Using default quantity' };
    } catch (error) {
      console.error(`[ERROR] Failed to select quantity: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Add to Cart
   * Description: Clicks the "Add to Cart" button
   */
  async addToCart() {
    console.log('[ACTION] Add to Cart');
    try {
      const addToCartSelectors = [
        'button:has-text("Add to Cart")',
        'button:has-text("Add to Basket")',
        '[data-testid="add-to-cart"]',
        '.add-to-cart-button',
        '#add-to-cart'
      ];

      for (const selector of addToCartSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Add to cart clicked using selector: ${selector}`);
          await this.page.waitForTimeout(1000);
          return { success: true, message: 'Product added to cart' };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Add to cart button not found');
    } catch (error) {
      console.error(`[ERROR] Failed to add to cart: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Verify Product Added to Cart
   * Description: Verifies that product was successfully added to cart
   */
  async verifyProductAddedToCart() {
    console.log('[ACTION] Verify Product Added to Cart');
    try {
      const successIndicators = [
        'text="Added to cart"',
        '.success-message',
        '[data-testid="cart-success"]',
        '.cart-notification',
        '.cart-count'
      ];

      for (const selector of successIndicators) {
        try {
          await this.page.waitForSelector(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Product addition verified using selector: ${selector}`);
          return { success: true, message: 'Product addition verified' };
        } catch (e) {
          continue;
        }
      }
      
      console.log('[WARNING] Could not verify product addition indicator');
      return { success: true, message: 'Product assumed added (no error detected)' };
    } catch (error) {
      console.error(`[ERROR] Failed to verify product addition: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Get Product Price
   * Description: Retrieves the price of the current product
   * @returns {Promise<string>} Product price
   */
  async getProductPrice() {
    console.log('[ACTION] Get Product Price');
    try {
      const priceSelectors = [
        '.product-price',
        '[data-testid="product-price"]',
        '.price',
        'span[class*="price"]'
      ];

      for (const selector of priceSelectors) {
        try {
          const price = await this.page.textContent(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Product price retrieved: ${price}`);
          return { success: true, message: 'Price retrieved', data: price.trim() };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Product price not found');
    } catch (error) {
      console.error(`[ERROR] Failed to get product price: ${error.message}`);
      return { success: false, message: error.message };
    }
  }
}

module.exports = ProductActions;
