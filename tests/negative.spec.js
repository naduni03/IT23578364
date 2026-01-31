const { test, expect } = require('@playwright/test');

// These scenarios contain intentional "wrong" inputs or mismatched expectations
const scenarios = [
  // -------------------- NEGATIVE FUNCTIONAL TEST CASES (20) --------------------

{
  id: 'Neg_Fun_0001',
  name: 'Joined words without spaces',
  input: 'mama gedharayanavaa',
  expected: 'මම ගෙදර යනවා'
},
{
  id: 'Neg_Fun_0002',
  name: 'Heavy misspelling',
  input: 'mama cmpus ynva',
  expected: 'මම කැම්පස් යනවා'
},
{
  id: 'Neg_Fun_0003',
  name: 'Unsupported shorthand',
  input: 'mt help ekak one',
  expected: 'මට help එකක් ඕනේ'
},
{
  id: 'Neg_Fun_0004',
  name: 'Random characters',
  input: 'asdfghjkl',
  expected: 'System should not attempt to translate meaningless character sequences and should display the input unchanged without producing incorrect output.'
},
{
  id: 'Neg_Fun_0005',
  name: 'Symbols only input',
  input: '!!!@@@###',
  expected: 'System should not attempt to translate symbol-only input and should display the input unchanged without any error.'
},
{
  id: 'Neg_Fun_0006',
  name: 'Incomplete negation',
  input: 'mama enne n',
  expected: 'මම එන්නෙ නැ'
},
{
  id: 'Neg_Fun_0007',
  name: 'Slang sentence',
  input: 'ado ela bn',
  expected: 'අඩෝ එල බන්'
},

{
  id: 'Neg_Fun_0008',
  name: 'Mixed symbols and text',
  input: '##oya@@lassanai$$',
  expected: 'System should ignore special characters and process only valid textual content without crashing or producing incorrect translation.'
},
{
  id: 'Neg_Fun_0009',
  name: 'Broken words with spaces',
  input: 'm a m a k a m a k a v a',
  expected: 'මම කෑම කෑවා'
},
{
  id: 'Neg_Fun_0010',
  name: 'Numbers only',
  input: '1234567890',
  expected: 'No translation should occur for numeric-only input'
},


];

for (const scenario of scenarios) {
  test(`${scenario.id}: ${scenario.name}`, async ({ page }) => {
    // 1. Navigate to the site
    await page.goto('https://www.swifttranslator.com/');

    // 2. Select the input area
    const inputArea = page.getByPlaceholder('Input Your Singlish Text Here.');
    
    // 3. Type the "wrong" input
    if (scenario.input !== '') {
        await inputArea.pressSequentially(scenario.input, { delay: 30 });
    } else {
        await inputArea.fill(''); // Handle empty case
    }

    // 4. Locate the output div
    const outputDiv = page.locator('div.whitespace-pre-wrap.overflow-y-auto').first();

    // 5. Wait for the translation to occur (using a short delay for stability)
    await page.waitForTimeout(2000); 
    
    const actualOutput = (await outputDiv.innerText()).trim();
    console.log(`TC ID: ${scenario.id} | Input: "${scenario.input}" | Actual: "${actualOutput}"`);

    // 6. Capture screenshot for evidence
    await page.screenshot({ path: `screenshots/${scenario.id}.png` });

    // 7. THE FIX: Direct assertion. 
    // If actualOutput is NOT EXACTLY equal to scenario.expected, the test FAILS.
    expect(actualOutput).toBe(scenario.expected);
  });
}