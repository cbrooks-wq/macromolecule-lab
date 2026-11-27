/* data.js — ALL the science for the Macromolecule Lab lives here.
   Teachers: you can edit colors, samples, procedures, and feedback text in this file
   without touching any other code. Colors are written as hex codes (#rrggbb). */

/* ---------- Colors students can observe ---------- */
const COLORS = {
  'blue':                    '#3d7fd9',
  'green':                   '#6fa24a',
  'yellow':                  '#e2c13a',
  'orange':                  '#e5852b',
  'brick red':               '#a63a22',
  'amber':                   '#d9a04a',
  'blue-black':              '#1d2140',
  'violet':                  '#7d3fa6',
  'pink throughout':         '#f0a9bb',
  'red-orange layer on top': '#d8492c',
  'colorless':               '#e6eff4'
};

/* How a tube looks for a given observed color. Sudan III positive is two layers. */
function tubeLook(key) {
  if (key === 'red-orange layer on top') return { fill: '#f6dde3', layer: '#d8492c' };
  return { fill: COLORS[key] || '#e6eff4' };
}

/* Benedict's goes further along this scale as the amount of simple sugar increases. */
const SUGAR_SCALE = ['blue', 'green', 'yellow', 'orange', 'brick red'];

/* ---------- The five indicator tests ---------- */
const TESTS = {
  benedicts: {
    name: "Benedict's test", short: "Benedict's", reagent: "Benedict's solution",
    molecule: 'sugar', detects: 'simple sugars like glucose', group: 'a simple sugar (carbohydrate)',
    control: 'glucose', heatMin: 5, negative: 'blue', reagentColor: '#3d7fd9', amount: '2 mL',
    choices: ['blue', 'green', 'orange', 'brick red', 'violet'],
    steps: ["Choose Benedict's solution and add 2 mL to each tube.",
            'Heat both tubes in the boiling water bath for 5 minutes.',
            'Compare the sample tube with the water tube. Record the colors.'],
    positiveText: 'green, yellow, orange, or brick red (more sugar moves further toward brick red)'
  },
  iodine: {
    name: 'Iodine test', short: 'Iodine', reagent: "Iodine (Lugol's) solution",
    molecule: 'starch', detects: 'starch, a complex carbohydrate', group: 'starch (a complex carbohydrate)',
    control: 'starch', heatMin: 0, avoidHeat: true, negative: 'amber', reagentColor: '#c98b2e', amount: '3 drops',
    choices: ['amber', 'blue-black', 'violet', 'brick red'],
    steps: ['Choose iodine solution and add 3 drops to each tube.',
            'Do not heat. Iodine works at room temperature.',
            'Compare the sample tube with the water tube. Record the colors.'],
    positiveText: 'blue-black'
  },
  biuret: {
    name: 'Biuret test', short: 'Biuret', reagent: 'Biuret reagent',
    molecule: 'protein', detects: 'proteins (their peptide bonds)', group: 'protein',
    control: 'egg', heatMin: 0, negative: 'blue', reagentColor: '#5b8fd6', amount: '2 mL',
    choices: ['blue', 'violet', 'brick red', 'amber'],
    steps: ['Choose Biuret reagent and add 2 mL to each tube.',
            'No heat is needed. Swirl gently and wait 1 minute.',
            'Compare the sample tube with the water tube. Record the colors.'],
    positiveText: 'violet (purple)'
  },
  sudan: {
    name: 'Sudan III test', short: 'Sudan III', reagent: 'Sudan III stain',
    molecule: 'lipid', detects: 'lipids (fats and oils)', group: 'lipid',
    control: 'oil', heatMin: 0, negative: 'pink throughout', reagentColor: '#c8372a', amount: '3 drops',
    choices: ['pink throughout', 'red-orange layer on top', 'violet', 'blue-black'],
    steps: ['Choose Sudan III stain and add 3 drops to each tube.',
            'No heat is needed. Swirl, then let the tubes stand for 1 minute.',
            'Look for a stained layer floating on top. Record what you see.'],
    positiveText: 'a red-orange stained layer floating on top'
  },
  dische: {
    name: 'Diphenylamine test', short: 'Diphenylamine', reagent: 'Diphenylamine reagent',
    molecule: 'dna', detects: 'DNA (the sugar deoxyribose in its nucleotides)', group: 'DNA (a nucleic acid)',
    control: 'dna', heatMin: 10, negative: 'colorless', reagentColor: '#e8efe6', amount: '2 mL',
    choices: ['colorless', 'blue', 'green', 'blue-black'],
    steps: ['Choose diphenylamine reagent and add 2 mL to each tube.',
            'Heat both tubes in the boiling water bath for 10 minutes.',
            'Compare the sample tube with the water tube. Record the colors.'],
    positiveText: 'blue',
    demoNote: 'In a real classroom, diphenylamine reagent is made with concentrated acids, so your teacher usually runs this test as a demonstration. You can run it here because the lab is virtual.'
  }
};
const TEST_ORDER = ['benedicts', 'iodine', 'biuret', 'sudan', 'dische'];

/* ---------- Molecules students make claims about ---------- */
const MOLECULES = {
  sugar:   { label: 'Simple sugar',          test: 'benedicts' },
  starch:  { label: 'Starch',                test: 'iodine' },
  protein: { label: 'Protein',               test: 'biuret' },
  lipid:   { label: 'Lipid',                 test: 'sudan' },
  dna:     { label: 'DNA (nucleic acid)',    test: 'dische' }
};
const MOL_ORDER = ['sugar', 'starch', 'protein', 'lipid', 'dna'];

/* ---------- Samples ----------
   has: which molecules a test can detect in it.  sugarLevel: index into SUGAR_SCALE.
   look: the sample's color before any reagent is added. */
const SAMPLES = {
  water:   { name: 'Distilled water',     short: 'water',         has: [],                          look: '#e6eff4' },
  glucose: { name: 'Glucose solution',    short: 'glucose',       has: ['sugar'],   sugarLevel: 4,  look: '#e9f1f4' },
  starch:  { name: 'Starch solution',     short: 'starch',        has: ['starch'],                  look: '#eceeea' },
  egg:     { name: 'Egg white (albumin)', short: 'egg white',     has: ['protein'],                 look: '#f2ebcc' },
  oil:     { name: 'Vegetable oil',       short: 'vegetable oil', has: ['lipid'],                   look: '#f0da7c' },
  dna:     { name: 'DNA solution',        short: 'DNA',           has: ['dna'],                     look: '#e9f0f3' },
  A: { name: 'Mystery sample A', short: 'Sample A', reveal: 'apple juice',        has: ['sugar'],                     sugarLevel: 4, look: '#efd28a' },
  B: { name: 'Mystery sample B', short: 'Sample B', reveal: 'whole milk',         has: ['sugar', 'protein', 'lipid'], sugarLevel: 2, look: '#f7f6f0' },
  C: { name: 'Mystery sample C', short: 'Sample C', reveal: 'strawberry extract', has: ['sugar', 'dna'],              sugarLevel: 3, look: '#f1c5ce' }
};
const CONTROL_ORDER = ['water', 'glucose', 'starch', 'egg', 'oil', 'dna'];
const MYSTERY_ORDER = ['A', 'B', 'C'];

/* ---------- What a tube shows ----------
   sampleId + testId + whether it was heated  ->  the color name students see. */
function getResult(sampleId, testId, heated) {
  const s = SAMPLES[sampleId];
  const t = TESTS[testId];
  const present = s.has.includes(t.molecule);
  switch (testId) {
    case 'benedicts': return (present && heated) ? SUGAR_SCALE[s.sugarLevel] : 'blue';     // needs heat
    case 'iodine':    return (present && !heated) ? 'blue-black' : 'amber';                // heat breaks the complex
    case 'biuret':    return present ? 'violet' : 'blue';
    case 'sudan':     return present ? 'red-orange layer on top' : 'pink throughout';
    case 'dische':    return (present && heated) ? 'blue' : 'colorless';                   // needs heat
  }
  return 'colorless';
}
function isPositive(testId, key) { return key !== TESTS[testId].negative; }

/* Is a run done the right way? (heat when needed, no heat for iodine) */
function runIsValid(testId, heated) {
  const t = TESTS[testId];
  if (t.heatMin) return heated;
  if (t.avoidHeat) return !heated;
  return true;
}

/* Helper for analysis questions: a sample's correct (heated) Benedict's color. */
function benedictsColor(state, sampleId) {
  return getResult(sampleId, 'benedicts', true);
}

/* ---------- Background page check ---------- */
const BACKGROUND_QUESTIONS = [
  {
    id: 'bg1',
    prompt: 'You want to know whether a food contains <strong>starch</strong>. Which test do you use?',
    options: [
      { text: "Benedict's test", fb: "Benedict's detects simple sugars. Starch is a long chain of glucose, and Benedict's can't detect it. Check the test table above." },
      { text: 'Iodine test', correct: true, fb: 'Iodine fits inside the coiled starch chain and turns blue-black.' },
      { text: 'Biuret test', fb: 'Biuret detects the peptide bonds in proteins, not carbohydrates.' },
      { text: 'Sudan III test', fb: 'Sudan III dissolves in fats and oils. Starch is a carbohydrate.' }
    ]
  },
  {
    id: 'bg2',
    prompt: 'Which two tests need the <strong>boiling water bath</strong>?',
    options: [
      { text: "Benedict's and diphenylamine", correct: true, fb: 'Both reactions need heat energy. Without heat, they show a false negative.' },
      { text: 'Iodine and Biuret', fb: 'Both of these work at room temperature. Look at the "Heat?" column in the test table.' },
      { text: 'Sudan III and Biuret', fb: 'Neither needs heat. Look at the "Heat?" column in the test table.' },
      { text: "Benedict's and iodine", fb: "Benedict's needs heat, but iodine doesn't. Heating actually ruins the iodine test." }
    ]
  }
];

/* ---------- Analysis questions ----------
   prompt and fb can be plain text or a function of the student's saved data. */
const ANALYSIS_QUESTIONS = [
  {
    id: 'q1', label: 'Purpose of the water control',
    prompt: 'In Part A, every station had a tube of distilled water. Why?',
    options: [
      { text: 'It showed what a negative result looks like, so you could compare', correct: true,
        fb: 'Right. The water tube keeps the reagent\'s starting color, so any change in the sample tube stands out.' },
      { text: 'It made the reagent react faster',
        fb: 'Water doesn\'t speed up the reaction. Look at your water tubes in Part A: they kept the reagent\'s starting color. That is the comparison point.' },
      { text: 'It diluted the sample so the color was easier to see',
        fb: 'The water tube never had any sample in it. It sat beside the sample tube so you could compare the two.' },
      { text: 'Nothing. The sample tube alone is enough',
        fb: 'Without a control you can\'t tell a real change from the reagent\'s normal color. Iodine is already amber before it touches anything.' }
    ]
  },
  {
    id: 'q2', label: 'Starch and Benedict\'s',
    prompt: 'Starch is made of thousands of glucose units, yet starch solution stays blue in Benedict\'s test. Why?',
    options: [
      { text: 'Benedict\'s detects simple sugars, and in starch the glucose is locked in long chains', correct: true,
        fb: 'Right. Benedict\'s reacts with free simple sugars. A starch chain has almost none of the reactive ends Benedict\'s needs.' },
      { text: 'Starch contains no sugar at all',
        fb: 'Starch is built entirely from glucose. The glucose units are linked into long chains, so Benedict\'s can\'t react with them. Reread the carbohydrate card on the Background page.' },
      { text: 'The starch wasn\'t heated long enough',
        fb: 'More heating won\'t help. The problem is the molecule\'s structure, not the procedure.' },
      { text: 'Iodine must be added before Benedict\'s will work',
        fb: 'Each test works on its own. Iodine detects starch; Benedict\'s detects simple sugars.' }
    ]
  },
  {
    id: 'q3', label: 'Skipping the water bath',
    prompt: 'A classmate tests apple juice with Benedict\'s solution but skips the water bath. The tube stays blue. What should they conclude?',
    options: [
      { text: 'Nothing yet. The test isn\'t valid without heat, so they should repeat it', correct: true,
        fb: 'Right. A negative result only counts if the procedure was followed.' },
      { text: 'Apple juice has no simple sugar',
        fb: s => `Check your Part B data: Sample A (apple juice) turned ${benedictsColor(s, 'A')} after heating. Without heat, Benedict's can't react, so the blue tube is a false negative.` },
      { text: 'Apple juice contains starch instead',
        fb: 'Benedict\'s doesn\'t detect starch, so a blue tube tells you nothing about starch. You would need the iodine test.' },
      { text: 'They should add more drops of Benedict\'s',
        fb: 'The amount of reagent wasn\'t the problem. Benedict\'s needs heat energy to react.' }
    ]
  },
  {
    id: 'q4', label: 'Evidence of protein in Sample B',
    prompt: 'Which evidence from your data shows that Sample B contains protein?',
    options: [
      { text: 'It turned violet with Biuret reagent', correct: true,
        fb: 'Right. Violet is the positive result for Biuret, which reacts with peptide bonds in proteins.' },
      { text: 'It looked white and cloudy before testing',
        fb: 'Appearance isn\'t evidence of a molecule. Many liquids look cloudy. Only a test result counts as evidence.' },
      { text: 'It changed color with Benedict\'s solution',
        fb: 'Benedict\'s detects simple sugars, so that result shows sugar (lactose), not protein.' },
      { text: 'It formed a red-orange layer with Sudan III',
        fb: 'Sudan III stains lipids. That layer is evidence of fat, not protein.' }
    ]
  },
  {
    id: 'q5', label: 'Benedict\'s color and sugar amount',
    prompt: s => `With Benedict's solution, Sample A turned <strong>${benedictsColor(s, 'A')}</strong> and Sample B turned <strong>${benedictsColor(s, 'B')}</strong>. What does the difference suggest?`,
    options: [
      { text: 'Sample A has more simple sugar than Sample B', correct: true,
        fb: 'Right. Benedict\'s colors run green → yellow → orange → brick red as the amount of simple sugar increases.' },
      { text: 'Sample B has more simple sugar than Sample A',
        fb: 'Benedict\'s moves toward brick red as sugar increases. Which sample is closer to brick red?' },
      { text: 'Sample B contains starch instead of sugar',
        fb: 'Any color change with Benedict\'s means simple sugar is present. Starch is detected with iodine.' },
      { text: 'The colors say nothing about the amount of sugar',
        fb: 'Benedict\'s is semi-quantitative: the further toward brick red, the more simple sugar.' }
    ]
  },
  {
    id: 'q6', label: 'Complexity: glucose vs. starch',
    prompt: 'Which molecule is more complex, glucose or starch?',
    options: [
      { text: 'Starch, because it is a polymer made of many glucose monomers', correct: true,
        fb: 'Right. Glucose is a monomer (a simple sugar). Starch is a polymer: a long chain of glucose units.' },
      { text: 'Glucose, because it reacts with Benedict\'s solution',
        fb: 'Reacting with a test doesn\'t make a molecule complex. Complexity is about size and structure: how many units are linked.' },
      { text: 'They are the same molecule',
        fb: 'Starch is made of glucose, but linking thousands of units makes a different, much larger molecule with different properties.' },
      { text: 'Starch, because it is a protein',
        fb: 'Starch is a carbohydrate. Proteins are made of amino acids.' }
    ]
  },
  {
    id: 'q7', label: 'Detecting DNA in Sample C',
    prompt: 'Sample C turned blue with diphenylamine after heating. Which macromolecule did you detect, and what is its monomer?',
    options: [
      { text: 'Nucleic acid (DNA); its monomers are nucleotides', correct: true,
        fb: 'Right. Diphenylamine reacts with deoxyribose, the sugar inside each DNA nucleotide.' },
      { text: 'Protein; its monomers are amino acids',
        fb: 'Biuret is the protein test. Diphenylamine reacts with deoxyribose in DNA.' },
      { text: 'Carbohydrate; its monomer is glucose',
        fb: 'Deoxyribose is a sugar, but here it is part of DNA\'s nucleotides. Free glucose doesn\'t turn diphenylamine blue.' },
      { text: 'Lipid; its monomers are fatty acids',
        fb: 'Lipids are detected with Sudan III. Look at your Sudan III result for Sample C.' }
    ]
  },
  {
    id: 'q8', label: 'Meaning of a negative result',
    prompt: 'Sample A tested negative with Biuret reagent. What is the most accurate conclusion?',
    options: [
      { text: 'Protein was not detected by this test', correct: true,
        fb: 'Right. Every test has a detection limit. A negative means "not detected," not "definitely zero."' },
      { text: 'Sample A contains zero protein',
        fb: 'Tests can miss very small amounts. Apple juice has a tiny bit of protein, below what Biuret can show.' },
      { text: 'The Biuret reagent wasn\'t working',
        fb: 'Your egg white control turned violet in Part A, so the reagent works. That is another reason controls matter.' },
      { text: 'Sample A must be a lipid instead',
        fb: 'A negative protein test says nothing about lipids. You need the Sudan III result for that.' }
    ]
  }
];
