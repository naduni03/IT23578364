const { test, expect } = require('@playwright/test');

// You can expand this array to include all 34+ required scenarios
const scenarios = [
  // -------------------- POSITIVE FUNCTIONAL TEST CASES (25) --------------------

  {
  id: 'Pos_Fun_0001',
  name: 'Question',
  input: 'oyaa harry potter potha kiyevvadha ?',
  expected: 'ඔයා harry potter පොත කියෙව්වද ?'
},
{
    id: 'Pos_Fun_0002',
    name: 'Simple daily sentence',
    input: 'mama gedhara yanavaa',
    expected: 'මම ගෙදර යනවා'
  },

  {
    id: 'Pos_Fun_0003',
    name: 'Cause-effect sentence',
    input: 'mama adha campus giya nisaa hari amaaru unaa',
    expected: 'මම අද campus ගිය නිසා හරි අමාරු උනා'
  },
  {
    id: 'Pos_Fun_0004',
    name: 'Past tense sentence',
    input: 'mama iiyee office giyaa',
    expected: 'මම ඊයේ office ගියා'
   },

   {
    id: 'Pos_Fun_0005',
   name: 'Plural noun sentence',
    input: 'Lamayi gedhara innee',
    expected: 'ළමයි ගෙදර ඉන්නේ'
   },
   
   {
     id: 'Pos_Fun_0006',
     name: 'Command / instruction input',
     input: 'karunaakaralaa magee file eka yavanna',
     expected: 'කරුනාකරලා මගේ  file එක යවන්න'
   },

  {
    id: 'Pos_Fun_0007',
    name: 'Future plan',
    input: 'api heta film ekak balanna yamu',
    expected: 'අපි හෙට film එකක් බලන්න යමු'
  },
  {
    id: 'Pos_Fun_0008',
    name: 'Negative meaning sentence',
    input: 'mama enne naehae',
    expected: 'මම එන්නෙ නැහැ'
  },

  {
    id: 'Pos_Fun_0009',
    name: 'Paragraph-style input',
    input: 'mata adha lecture ekak thiyenavaa. e lecture eka ivara unaata passe assignment eka submit karanna one kiyala lecturer kivvaa. e nisaa mama e assignment eka hariyata complete karala submit karanna one. ita passe api yaluvo ekka film ekak balalaa emu. ehema naththan api restaurant ekakata gihin dinner ekak aragena tikak vela relax vela muhudhath balaala gedhara enna plan karamu.',
    expected: 'මට අද lecture එකක් තියෙනවා. ඒ lecture එක ඉවර උනාට පස්සෙ assignment එක submit කරන්න ඕනේ කියලා lecturer කිව්වා. ඒ නිසා මම ඒ assignment එක හරියට complete කරලා submit කරන්න ඕනේ. ඊට පස්සේ අපි යාලුවෝ එක්ක film එකක් බලලා එමු. එහෙම නැත්තම් අපි restaurant එකකට ගිහිං dinner එකක් අරගෙන ටිකක් වෙලා relax වෙලා මුහුදත් බලලා ගෙදර එන්න plan කරමු.'
  },
  {
  id: 'Pos_Fun_0010',
  name: 'Listen instruction',
  input: 'ahagena inna',
  expected: 'අහගෙන ඉන්න'
},
  
  {
    id: 'Pos_Fun_0011',
    name: 'Cause and effect sentence',
    input: 'vaessa nisaa mama ennee naehae',
    expected: 'වැස්ස නිසා මම එන්නේ නැහැ'
  },
  {
    id: 'Pos_Fun_0012',
    name: 'Mixed English nouns',
    input: 'meeting eka heta thiyenavaa',
    expected: 'meeting එක හෙට තියෙනවා'
  },
{
  id: 'Pos_Fun_0013',
  name: 'Time and number',
  input: 'adha 7.30 AM class thiyenavaa',
  expected: 'අද 7.30 AM class තියෙනවා'
},
{
  id: 'Pos_Fun_0014',
  name: 'Polite request',
  input: 'mata lesson eka kiyala dhenna puluvandha ?',
  expected: 'මට lesson එක කියල දෙන්න පුලුවන්ද ?'
},
{
  id: 'Pos_Fun_0015',
  name: 'Conditional sentence',
  input: 'oyaa innavaa nam mama innavaa',
  expected: 'ඔයා ඉන්නවා නම් මම ඉන්නවා'
},
{
  id: 'Pos_Fun_0016',
  name: 'Simple command',
  input: 'eeka balanna',
  expected: 'ඒක බලන්න'
},
{
  id: 'Pos_Fun_0017',
  name: 'Emphasized adjective',
  input: 'hari lassanayi',
  expected: 'හරි ලස්සනයි'
},
{
  id: 'Pos_Fun_0018',
  name: 'Repetition emphasis',
  input: 'hari hari eeka hoDHAyi',
  expected: 'හරි හරි ඒක හොඳයි'
},
{
  id: 'Pos_Fun_0019',
  name: 'Place and transport',
  input: 'me Colombo yana bus eka',
  expected: 'මෙ Colombo යන bus එක'
},
{
  id: 'Pos_Fun_0020',
  name: 'Currency and payment',
  input: 'Rs.2500 payment eka',
  expected: 'Rs.2500 payment එක'
},
{
  id: 'Pos_Fun_0021',
  name: 'Brand name sentence',
  input: 'Zoom meeting ekak thiyenavaa',
  expected: 'Zoom meeting එකක් තියෙනවා'
},

{
  id: 'Pos_Fun_0022',
  name: 'Greeting question',
  input: 'oyaata dhaen kohomadha ?',
  expected: 'ඔයාට දැන් කොහොමද ?'
},
{
  id: 'Pos_Fun_0023',
  name: 'Simple confirmation',
  input: 'eeka hari',
  expected: 'ඒක හරි'
},
{
  id: 'Pos_Fun_0024',
  name: 'Food related sentence',
  input: 'api adha pizza kanavaa',
  expected: 'අපි අද pizza කනවා'
},

// ----------- POSITIVE FUNCTIONAL (300+ CHARACTERS) -----------

// {
//   id: 'Pos_Fun_0025',
//   name: 'Long paragraph positive conversion',
//   input: 'mama adha office giyaa nisa hari amaru una namuth mama wada karala gedhara awith passe bath kanne witarai ehema hari loku prashnayak naththang mama tikak nidagatta heta udema aye office yanna thiyenavaa kiyala hithala mama loku adahasak aththara hari loku loku wenasak nathuwa inne kiyala hithenavaa',
//   expected: 'මම අද office ගියා නිසා හරි අමාරු උනා නමුත් මම වැඩ කරලා ගෙදර ඇවිත් පස්සේ බත් කන්නෙ විතරයි එහෙම හරි ලොකු ප්‍රශ්නයක් නැත්නම් මම ටිකක් නිදාගත්ත හෙට උදේම ආයෙ office යන්න තියෙනවා කියලා හිතලා මම ලොකු අදහසක් අත්හැර හරි ලොකු ලොකු වෙනසක් නැතුව ඉන්නේ කියලා හිතෙනවා'
// }

  

];

for (const scenario of scenarios) {
  test(`${scenario.id}: ${scenario.name}`, async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    // Input: Singlish text box [cite: 303]
    const inputArea = page.getByPlaceholder('Input Your Singlish Text Here.');
    await inputArea.pressSequentially(scenario.input, { delay: 30 });

    // Output: The specific results div we found in your DevTools
    const outputDiv = page.locator('div.whitespace-pre-wrap.overflow-y-auto').first();

    // Verification: Real-time update check [cite: 372, 392]
    await expect(outputDiv).not.toBeEmpty({ timeout: 10000 });
    
    const actualOutput = await outputDiv.innerText();
    console.log(`TC ID: ${scenario.id} | Actual: ${actualOutput}`);

    // Requirements check: Save a screenshot for your report evidence
    await page.screenshot({ path: `screenshots/${scenario.id}.png` });

    // Status Check
    // Note: For Neg_Fun tests, you might expect the output to be messy
    if (scenario.id.startsWith('Pos')) {
        expect(actualOutput.trim()).toBe(scenario.expected);
    }
  });
}