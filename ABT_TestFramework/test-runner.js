#!/usr/bin/env node

/**
 * Test Runner - ABT Framework
 * Main execution script for running Action-based Testing test suites
 */

const PlaceOrderTest = require('./test-modules/PlaceOrderTest');
const NegativeOrderTests = require('./test-modules/NegativeOrderTests');
const fs = require('fs');
const path = require('path');

class TestRunner {
  constructor() {
    this.startTime = null;
    this.endTime = null;
    this.allResults = [];
  }

  printBanner() {
    console.log('\n');
    console.log('╔══════════════════════════════════════════════════════════╗');
    console.log('║                                                          ║');
    console.log('║        ACTION-BASED TESTING (ABT) FRAMEWORK              ║');
    console.log('║        Order Placement Automation Tests                  ║');
    console.log('║        Target: demo.testarchitect.com                    ║');
    console.log('║                                                          ║');
    console.log('╚══════════════════════════════════════════════════════════╝');
    console.log('\n');
  }

  printHelp() {
    console.log('\nUsage: node test-runner.js [options]\n');
    console.log('Options:');
    console.log('  --test <name>     Run specific test suite');
    console.log('                    Options: place-order, negative, all');
    console.log('  --report          Generate detailed HTML report');
    console.log('  --help            Show this help message');
    console.log('\nExamples:');
    console.log('  node test-runner.js                    # Run all tests');
    console.log('  node test-runner.js --test place-order # Run place order tests');
    console.log('  node test-runner.js --test negative    # Run negative tests');
    console.log('  node test-runner.js --report           # Run all tests with report');
    console.log('\n');
  }

  async runPlaceOrderTests() {
    console.log('\n[INFO] Starting Place Order Test Suite...\n');
    const testSuite = new PlaceOrderTest();
    const results = await testSuite.runAllTests();
    this.allResults.push(...results);
    return results;
  }

  async runNegativeTests() {
    console.log('\n[INFO] Starting Negative Test Suite...\n');
    const testSuite = new NegativeOrderTests();
    const results = await testSuite.runAllTests();
    this.allResults.push(...results);
    return results;
  }

  async runAllTests() {
    this.startTime = new Date();
    
    await this.runPlaceOrderTests();
    // Uncomment to run negative tests
    // await this.runNegativeTests();
    
    this.endTime = new Date();
  }

  generateSummary() {
    console.log('\n');
    console.log('╔══════════════════════════════════════════════════════════╗');
    console.log('║                  TEST EXECUTION SUMMARY                  ║');
    console.log('╚══════════════════════════════════════════════════════════╝');
    console.log('\n');

    const totalTests = this.allResults.length;
    const passedTests = this.allResults.filter(r => r.passed).length;
    const failedTests = this.allResults.filter(r => !r.passed).length;
    const successRate = totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(2) : 0;

    console.log(`Total Test Cases: ${totalTests}`);
    console.log(`Passed: ${passedTests} ✓`);
    console.log(`Failed: ${failedTests} ✗`);
    console.log(`Success Rate: ${successRate}%`);
    
    if (this.startTime && this.endTime) {
      const duration = ((this.endTime - this.startTime) / 1000).toFixed(2);
      console.log(`Execution Time: ${duration} seconds`);
    }

    console.log('\n');
    console.log('Test Results:');
    console.log('─────────────────────────────────────────────────────────');
    
    this.allResults.forEach((result, index) => {
      const status = result.passed ? '✓ PASS' : '✗ FAIL';
      console.log(`${index + 1}. [${status}] ${result.name}`);
    });

    console.log('\n');

    if (failedTests === 0) {
      console.log('╔══════════════════════════════════════════════════════════╗');
      console.log('║              ALL TESTS PASSED SUCCESSFULLY! ✓            ║');
      console.log('╚══════════════════════════════════════════════════════════╝');
    } else {
      console.log('╔══════════════════════════════════════════════════════════╗');
      console.log('║              SOME TESTS FAILED - REVIEW LOGS ✗           ║');
      console.log('╚══════════════════════════════════════════════════════════╝');
    }
    console.log('\n');
  }

  generateHTMLReport() {
    const reportDir = path.join(__dirname, 'test-results');
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const reportPath = path.join(reportDir, `test-report-${timestamp}.html`);

    const totalTests = this.allResults.length;
    const passedTests = this.allResults.filter(r => r.passed).length;
    const failedTests = this.allResults.filter(r => !r.passed).length;
    const successRate = totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(2) : 0;
    const duration = this.startTime && this.endTime ? 
      ((this.endTime - this.startTime) / 1000).toFixed(2) : 'N/A';

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ABT Test Report - ${new Date().toLocaleString()}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f5f5f5; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; }
        .header h1 { font-size: 28px; margin-bottom: 10px; }
        .header p { opacity: 0.9; }
        .summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; padding: 30px; }
        .summary-card { background: #f8f9fa; padding: 20px; border-radius: 8px; border-left: 4px solid #667eea; }
        .summary-card h3 { color: #666; font-size: 14px; margin-bottom: 10px; text-transform: uppercase; }
        .summary-card .value { font-size: 32px; font-weight: bold; color: #333; }
        .summary-card.passed { border-left-color: #28a745; }
        .summary-card.passed .value { color: #28a745; }
        .summary-card.failed { border-left-color: #dc3545; }
        .summary-card.failed .value { color: #dc3545; }
        .results { padding: 30px; }
        .results h2 { margin-bottom: 20px; color: #333; }
        .test-item { background: #f8f9fa; padding: 15px 20px; margin-bottom: 10px; border-radius: 6px; display: flex; align-items: center; justify-content: space-between; }
        .test-item.passed { border-left: 4px solid #28a745; }
        .test-item.failed { border-left: 4px solid #dc3545; }
        .test-name { font-weight: 500; color: #333; }
        .test-status { padding: 5px 15px; border-radius: 20px; font-size: 12px; font-weight: bold; }
        .test-status.passed { background: #28a745; color: white; }
        .test-status.failed { background: #dc3545; color: white; }
        .footer { padding: 20px 30px; background: #f8f9fa; border-radius: 0 0 8px 8px; text-align: center; color: #666; font-size: 14px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🧪 Action-Based Testing (ABT) Report</h1>
            <p>Order Placement Automation Tests - demo.testarchitect.com</p>
            <p>Generated: ${new Date().toLocaleString()}</p>
        </div>
        
        <div class="summary">
            <div class="summary-card">
                <h3>Total Tests</h3>
                <div class="value">${totalTests}</div>
            </div>
            <div class="summary-card passed">
                <h3>Passed</h3>
                <div class="value">${passedTests}</div>
            </div>
            <div class="summary-card failed">
                <h3>Failed</h3>
                <div class="value">${failedTests}</div>
            </div>
            <div class="summary-card">
                <h3>Success Rate</h3>
                <div class="value">${successRate}%</div>
            </div>
            <div class="summary-card">
                <h3>Duration</h3>
                <div class="value">${duration}s</div>
            </div>
        </div>
        
        <div class="results">
            <h2>Test Results</h2>
            ${this.allResults.map((result, index) => `
                <div class="test-item ${result.passed ? 'passed' : 'failed'}">
                    <span class="test-name">${index + 1}. ${result.name}</span>
                    <span class="test-status ${result.passed ? 'passed' : 'failed'}">
                        ${result.passed ? '✓ PASSED' : '✗ FAILED'}
                    </span>
                </div>
            `).join('')}
        </div>
        
        <div class="footer">
            <p>Action-Based Testing Framework © 2024 | Powered by Playwright</p>
        </div>
    </div>
</body>
</html>
    `;

    fs.writeFileSync(reportPath, html);
    console.log(`\n[INFO] HTML Report generated: ${reportPath}\n`);
  }

  async run() {
    const args = process.argv.slice(2);
    
    if (args.includes('--help')) {
      this.printHelp();
      return;
    }

    this.printBanner();

    const testIndex = args.indexOf('--test');
    const generateReport = args.includes('--report');

    try {
      if (testIndex !== -1 && args[testIndex + 1]) {
        const testName = args[testIndex + 1];
        
        this.startTime = new Date();
        
        switch (testName.toLowerCase()) {
          case 'place-order':
            await this.runPlaceOrderTests();
            break;
          case 'negative':
            await this.runNegativeTests();
            break;
          case 'all':
            await this.runAllTests();
            break;
          default:
            console.error(`[ERROR] Unknown test suite: ${testName}`);
            this.printHelp();
            return;
        }
        
        this.endTime = new Date();
      } else {
        await this.runAllTests();
      }

      this.generateSummary();

      if (generateReport) {
        this.generateHTMLReport();
      }

      const failedTests = this.allResults.filter(r => !r.passed).length;
      process.exit(failedTests > 0 ? 1 : 0);

    } catch (error) {
      console.error('\n[FATAL ERROR] Test execution failed:');
      console.error(error);
      process.exit(1);
    }
  }
}

// Run the test runner
const runner = new TestRunner();
runner.run();
