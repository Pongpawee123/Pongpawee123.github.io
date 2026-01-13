/**
 * Playwright Test for Pongpawee Pongngam Resume Website
 */
import { chromium } from 'playwright';

async function testResumeWebsite() {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const errors = [];
    
    // Listen for console errors
    page.on('console', msg => {
        if (msg.type() === 'error') {
            errors.push(`Console Error: ${msg.text()}`);
        }
    });
    
    // Listen for page errors
    page.on('pageerror', err => {
        errors.push(`Page Error: ${err.message}`);
    });
    
    try {
        // Navigate to the local file
        await page.goto(`file://${process.cwd()}/index.html`);
        
        // Wait for page to load
        await page.waitForLoadState('domcontentloaded');
        await page.waitForTimeout(1000);
        
        // Check if main elements exist
        const heroExists = await page.$('.hero');
        const aboutExists = await page.$('.about');
        const skillsExists = await page.$('.skills');
        const educationExists = await page.$('.education');
        const experienceExists = await page.$('.experience');
        const contactExists = await page.$('.contact');
        const footerExists = await page.$('.footer');
        
        console.log('=== Website Structure Check ===');
        console.log(`Hero Section: ${heroExists ? '✓' : '✗'}`);
        console.log(`About Section: ${aboutExists ? '✓' : '✗'}`);
        console.log(`Skills Section: ${skillsExists ? '✓' : '✗'}`);
        console.log(`Education Section: ${educationExists ? '✓' : '✗'}`);
        console.log(`Experience Section: ${experienceExists ? '✓' : '✗'}`);
        console.log(`Contact Section: ${contactExists ? '✓' : '✗'}`);
        console.log(`Footer: ${footerExists ? '✓' : '✗'}`);
        
        // Check for name
        const name = await page.$eval('.name', el => el.textContent);
        console.log(`\nName Displayed: ${name}`);
        
        // Check CSS file loaded
        const stylesApplied = await page.$eval('.skill-bar', el => {
            return window.getComputedStyle(el).backgroundColor !== 'transparent';
        });
        console.log(`CSS Styles Applied: ${stylesApplied ? '✓' : '✗'}`);
        
        // Report errors
        if (errors.length > 0) {
            console.log('\n=== Errors Found ===');
            errors.forEach(err => console.log(err));
        } else {
            console.log('\n✓ No JavaScript errors detected');
        }
        
        console.log('\n=== Test Complete ===');
        
    } catch (err) {
        console.error('Test failed:', err.message);
    } finally {
        await browser.close();
    }
}

testResumeWebsite();
