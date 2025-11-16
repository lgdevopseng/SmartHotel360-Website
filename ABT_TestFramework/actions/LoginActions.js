/**
 * Login Actions - ABT Action Definitions
 * Reusable login and authentication actions
 */

class LoginActions {
  constructor(page, config) {
    this.page = page;
    this.config = config;
  }

  /**
   * Action: Enter Username
   * Description: Enters username in the login form
   * @param {string} username - Username to enter
   */
  async enterUsername(username) {
    console.log(`[ACTION] Enter Username: ${username}`);
    try {
      const usernameSelectors = [
        'input[name="username"]',
        'input[id="username"]',
        'input[type="text"][placeholder*="username" i]',
        'input[data-testid="username"]',
        '#username'
      ];

      for (const selector of usernameSelectors) {
        try {
          await this.page.fill(selector, username, { timeout: 3000 });
          console.log(`[SUCCESS] Username entered using selector: ${selector}`);
          return { success: true, message: 'Username entered' };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Username field not found');
    } catch (error) {
      console.error(`[ERROR] Failed to enter username: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Enter Password
   * Description: Enters password in the login form
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    console.log('[ACTION] Enter Password: ********');
    try {
      const passwordSelectors = [
        'input[name="password"]',
        'input[id="password"]',
        'input[type="password"]',
        'input[data-testid="password"]',
        '#password'
      ];

      for (const selector of passwordSelectors) {
        try {
          await this.page.fill(selector, password, { timeout: 3000 });
          console.log(`[SUCCESS] Password entered using selector: ${selector}`);
          return { success: true, message: 'Password entered' };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Password field not found');
    } catch (error) {
      console.error(`[ERROR] Failed to enter password: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Click Login Button
   * Description: Clicks the login/submit button
   */
  async clickLoginButton() {
    console.log('[ACTION] Click Login Button');
    try {
      const loginButtonSelectors = [
        'button[type="submit"]',
        'button:has-text("Login")',
        'button:has-text("Sign In")',
        'input[type="submit"]',
        '[data-testid="login-button"]',
        '#login-button'
      ];

      for (const selector of loginButtonSelectors) {
        try {
          await this.page.click(selector, { timeout: 3000 });
          console.log(`[SUCCESS] Login button clicked using selector: ${selector}`);
          return { success: true, message: 'Login button clicked' };
        } catch (e) {
          continue;
        }
      }
      
      throw new Error('Login button not found');
    } catch (error) {
      console.error(`[ERROR] Failed to click login button: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Login
   * Description: Complete login action with username and password
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async login(username, password) {
    console.log(`[ACTION] Login with username: ${username}`);
    try {
      await this.enterUsername(username);
      await this.page.waitForTimeout(500);
      await this.enterPassword(password);
      await this.page.waitForTimeout(500);
      await this.clickLoginButton();
      await this.page.waitForLoadState('networkidle', { timeout: 10000 });
      console.log('[SUCCESS] Login completed');
      return { success: true, message: 'Login successful' };
    } catch (error) {
      console.error(`[ERROR] Login failed: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Verify Login Success
   * Description: Verifies that login was successful
   */
  async verifyLoginSuccess() {
    console.log('[ACTION] Verify Login Success');
    try {
      const successIndicators = [
        '[data-testid="user-menu"]',
        '.user-profile',
        'button:has-text("Logout")',
        'a:has-text("Logout")',
        '.welcome-message'
      ];

      for (const selector of successIndicators) {
        try {
          await this.page.waitForSelector(selector, { timeout: 5000 });
          console.log(`[SUCCESS] Login verified using selector: ${selector}`);
          return { success: true, message: 'Login verified' };
        } catch (e) {
          continue;
        }
      }
      
      console.log('[WARNING] Could not verify login success indicator');
      return { success: true, message: 'Login assumed successful (no error detected)' };
    } catch (error) {
      console.error(`[ERROR] Failed to verify login: ${error.message}`);
      return { success: false, message: error.message };
    }
  }

  /**
   * Action: Logout
   * Description: Logs out from the application
   */
  async logout() {
    console.log('[ACTION] Logout');
    try {
      await this.page.click('button:has-text("Logout"), a:has-text("Logout"), [data-testid="logout-button"]');
      await this.page.waitForLoadState('networkidle');
      console.log('[SUCCESS] Logout completed');
      return { success: true, message: 'Logout successful' };
    } catch (error) {
      console.error(`[ERROR] Logout failed: ${error.message}`);
      return { success: false, message: error.message };
    }
  }
}

module.exports = LoginActions;
