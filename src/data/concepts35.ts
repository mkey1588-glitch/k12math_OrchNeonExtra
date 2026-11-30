import { ConceptNode } from '../types/curriculum';

export const CONCEPTS_35: ConceptNode[] = [
  {
    id: 'g3-multiplication-division',
    title: 'Multiplication & Division',
    shortTitle: 'Multiply & Divide',
    gradeLabel: 'Grade 3',
    gradeOrder: 4,
    realmId: 'sunstone-forge',
    stageId: 'concrete-builders',
    strand: 'number-operations',
    tagline: 'Multiplication scales equal groups; division shares fairly or counts groups!',
    realWorldHook: 'Packing 24 donuts into boxes of 6, or figuring seats in 7 rows of 8.',
    prerequisites: ['g2-equal-groups', 'g2-place-value-1000'],
    crossLinks: [
      {
        targetId: 'g4-multi-digit-ops',
        label: 'Break Arrays for Big Products',
        explanation: 'Splitting $7 \\times 8$ into $7 \\times (5 + 3)$ turns into multi-digit area box multiplication.',
      },
      {
        targetId: 'g6-ratios-rates',
        label: 'Multiplicative Scaling Fuels Ratios',
        explanation: 'Multiplying both ingredients by 3 keeps a recipe in the exact same ratio.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Donut Shop Boxes',
        realLifeSetting: 'Sunstone Bakery',
        summaryByDepth: {
          story:
            'If 6 boxes each hold 4 warm donuts, multiplication finds the total (6 × 4 = 24). If you bake 24 donuts and share them into 6 boxes, division tells how many fit in each (24 ÷ 6 = 4)!',
          visual:
            'Multiplication and division form a single reversible relationship across Arrays: Rows × Columns = Total, Total ÷ Rows = Columns.',
          formal:
            'Division is the inverse operation of multiplication for non-zero divisors: $a \\cdot b = c \\iff c / b = a \\ (b \\neq 0)$.',
        },
        steps: [
          {
            heading: 'Two Flavors of Division',
            body: '24 ÷ 6 can mean "24 shared into 6 equal boxes" OR "how many 6-donut boxes fit in 24?" Both equal 4!',
            mathTex: '24 \\div 6 = 4 \\iff 6 \\times 4 = 24',
            visualHint: 'Think of division as asking: "6 times WHAT makes 24?"',
          },
          {
            heading: 'Split Hard Facts With Easy Ones',
            body: 'Forgot 7 × 8? Slice 8 into 5 + 3! Seven 5s is 35, seven 3s is 21, and 35 + 21 = 56!',
            mathTex: '7 \\times 8 = 7 \\times (5 + 3) = 35 + 21 = 56',
            visualHint: 'Slice the rectangle cleanly down the middle with a glowing knife.',
          },
        ],
        misconception: {
          myth: 'Multiplying always makes a number bigger, and dividing always makes it smaller.',
          truth: 'With whole numbers > 1 that feels true—until you multiply by 1, 0, or later by fractions like × ½!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'The Distributive Rectangle Slice',
        realLifeSetting: 'Tile Mosaic',
        summaryByDepth: {
          story:
            'Any tough tile mosaic can be chopped into two friendly rectangles you already know by heart!',
          visual:
            'The Distributive Property is literally slicing an $r \\times c$ array vertically into $r \\times c_1$ and $r \\times c_2$.',
          formal:
            'Left-distributivity $a(b + c) = ab + ac$ breaks unknown products into known landmark facts.',
        },
        steps: [
          {
            heading: 'Use 5s and 2s as Building Blocks',
            body: 'Need 6 × 7? Use 6 × 5 = 30 plus 6 × 2 = 12 to get 42 instantly.',
            mathTex: '6 \\times 7 = (6 \\times 5) + (6 \\times 2) = 42',
            visualHint: 'Every 7-wide grid splits neatly into a 5-wide block + 2-wide strip.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Fact-Family Triangles',
        realLifeSetting: 'Forge Blueprint',
        summaryByDepth: {
          story:
            'Three numbers live in a triangle: the big Product at the peak, and two Factors at the base corners.',
          visual:
            'One fact-family triangle unlocks 4 equations simultaneously ($a \\times b = c$, $b \\times a = c$, $c \\div a = b$, $c \\div b = a$).',
          formal:
            'Associativity, commutativity, identity ($a \\cdot 1 = a$), and zero annihilation ($a \\cdot 0 = 0$) govern $\\mathbb{Z}$ multiplication; division by $0$ is undefined.',
        },
        keyFormulaTex: 'a \\times (b + c) = (a \\times b) + (a \\times c)',
        symbolGuide: [
          { symbol: '\\times', meaning: 'Equal groups scaled (rows × columns)' },
          { symbol: '\\div', meaning: 'Partition into equal shares or equal groups' },
        ],
        steps: [
          {
            heading: 'Why Dividing by Zero Breaks',
            body: 'If 12 ÷ 0 = ?, then 0 × ? = 12. No number times 0 ever makes 12!',
            visualHint: 'Sharing 12 cookies fairly among 0 plates makes no sense.',
          },
        ],
      },
    ],
    labType: 'area-array',
    labVariant: 'mult-div',
    labIntro:
      'Build 2D multiplication arrays and drag the "Distributive Splitter" blade to slice big grids into two friendly sub-rectangles!',
    discoveryQuests: [
      {
        id: 'g3-mult-q1',
        prompt: 'Create a 6 × 8 array (48 tiles) and slide the Distributive Split to 5 + 3!',
        hint: 'Set Rows = 6, Columns = 8, and Split At = 5.',
        xpReward: 50,
      },
      {
        id: 'g3-mult-q2',
        prompt: 'Switch to Division Sharing mode and split 24 tiles equally into 4 groups.',
        hint: 'Toggle "Division Mode" and adjust groups to 4.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g3-mult-c1',
        type: 'numeric-input',
        title: 'Distributive Rescue',
        prompt:
          'Maya forgot 8 × 7, so she split 7 into 5 + 2: (8 × 5) + (8 × 2). What is 8 × 7?',
        mathTex: '40 + 16 = ?',
        answer: 56,
        hints: [
          '8 × 5 = 40 and 8 × 2 = 16.',
          'Add 40 + 16 together.',
        ],
        explanation: '8 × (5 + 2) = 40 + 16 = 56.',
      },
      {
        id: 'g3-mult-c2',
        type: 'scenario-choice',
        title: 'Juice Box Packs',
        prompt:
          'You have 36 juice boxes and pack 6 into each cooler. Which equation tells how many coolers you fill?',
        options: [
          { label: '36 ÷ 6 = 6 coolers', feedback: 'Yes! Grouping 36 into 6s gives 6 full coolers.' },
          { label: '36 × 6 = 216 coolers', feedback: 'That multiplies instead of dividing into packs of 6!' },
          { label: '36 - 6 = 30 coolers', feedback: 'Subtracting 6 only fills ONE cooler, not all of them!' },
          { label: '36 + 6 = 42 coolers', feedback: 'Adding gives total boxes, not how many coolers of 6 fit inside 36.' },
        ],
        correctIndex: 0,
        hints: [
          'We are splitting 36 total items into equal groups of 6.',
          'Ask: 6 times what number equals 36?',
        ],
      },
      {
        id: 'g3-mult-c3',
        type: 'step-builder',
        title: 'Solve 9 × 6 Using Friendly 10s',
        prompt: 'Arrange the steps to compute 9 × 6 by thinking of 10 groups of 6 minus 1 group of 6:',
        steps: [
          'Start with 10 groups of 6, which equals 60',
          'Subtract 1 extra group of 6 because we only want 9 groups',
          'Calculate 60 - 6 = 54',
        ],
        hints: [
          'First find the easy 10 × 6 fact.',
          'Then take away one 6.',
        ],
        explanation: '9 × 6 = (10 × 6) - 6 = 60 - 6 = 54.',
      },
    ],
    mapCoord: { col: 4, row: 0 },
  },
  {
    id: 'g3-fractions-intro',
    title: 'Fractions as Fair Shares',
    shortTitle: 'Fractions Intro',
    gradeLabel: 'Grade 3',
    gradeOrder: 4,
    realmId: 'sunstone-forge',
    stageId: 'concrete-builders',
    strand: 'number-operations',
    tagline: 'A fraction is a single number built from EQUAL parts of a whole!',
    realWorldHook: 'Sharing 1 pizza fairly among 4 friends, or measuring 3/4 cup of flour.',
    prerequisites: ['g1-shapes-spatial', 'g3-multiplication-division'],
    crossLinks: [
      {
        targetId: 'g4-equivalent-fractions',
        label: 'Same Share, Finer Cuts',
        explanation: 'Slicing every piece in half turns 1/2 into 2/4 without changing how much pizza you get.',
      },
      {
        targetId: 'g6-ratios-rates',
        label: 'Part-Whole vs. Part-Part',
        explanation: 'A fraction compares part to whole; a ratio can compare part to another part.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Fair-Share Pizza Slices',
        realLifeSetting: 'Forge Pizzeria',
        summaryByDepth: {
          story:
            'Cut a round pizza into 4 EQUAL slices. Each slice is 1/4! If you eat 3 of those slices, you ate 3/4 of the whole pizza.',
          visual:
            'The bottom number (denominator) tells the size/name of each equal piece; the top number (numerator) counts how many pieces you took.',
          formal:
            'A unit fraction $1/b$ ($b \\in \\mathbb{Z}^+$) partitions $[0,1]$ into $b$ congruent subintervals, and $a/b = a \\cdot (1/b)$ counts $a$ copies.',
        },
        steps: [
          {
            heading: 'Pieces MUST Be Equal!',
            body: 'Cutting a pizza into 1 giant slice and 3 tiny crumbs does NOT make fourths—every share must be fair.',
            visualHint: 'A fair share means nobody can complain they got the tiny piece!',
          },
          {
            heading: 'Bigger Bottom = Smaller Slices',
            body: 'Sharing 1 pizza with 8 friends gives much smaller slices (1/8) than sharing with 2 friends (1/2)!',
            mathTex: '\\frac{1}{8} < \\frac{1}{2}',
            visualHint: 'More people at the table means thinner slices for each person.',
          },
        ],
        misconception: {
          myth: '1/8 is bigger than 1/4 because 8 is bigger than 4.',
          truth: 'More cuts shrink each slice! Splitting 1 cake among 8 people gives HALF as much per person as splitting among 4.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Fractions Live on the Number Line',
        realLifeSetting: 'Race Track Markers',
        summaryByDepth: {
          story:
            'A fraction isn’t just pizza—it’s an exact address between 0 and 1! Halfway down a 1-mile trail is the point 1/2.',
          visual:
            'Synchronizing pie sectors, fraction bars, and a 0-to-1 number line proves that 3/4 is one single number, not two separate numbers.',
          formal:
            'Embedding $\\mathbb{Q}$ on the number line establishes density: between any two fractions lies another fraction.',
        },
        steps: [
          {
            heading: 'Count Steps From 0 to 1',
            body: 'Split the path from 0 to 1 into 4 equal jumps. Jumping 3 times lands at 3/4; jumping 4 times reaches 4/4 = 1 whole!',
            mathTex: '\\frac{4}{4} = 1',
            visualHint: 'Count the spaces between 0 and 1, not the tick marks.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Numerator & Denominator Roles',
        realLifeSetting: 'Measuring Cup',
        summaryByDepth: {
          story:
            'Think of the bottom number as the "Denomination" (like nickels or quarters—what kind of piece) and the top as "How Many".',
          visual:
            '$\\frac{\\text{Count}}{\\text{Unit Size}}$ works just like saying "3 quarters" or "3 apples".',
          formal:
            'For $b > 0$, $\\frac{a}{b} = \\sum_{i=1}^a \\frac{1}{b}$, where $a = b \\implies \\frac{a}{b} = 1$ and $a > b$ gives improper fractions $> 1$.',
        },
        keyFormulaTex: '\\frac{\\text{Numerator (how many)}}{\\text{Denominator (equal parts in 1 whole)}}',
        symbolGuide: [
          { symbol: 'a', meaning: 'Numerator — counts how many equal pieces are shaded' },
          { symbol: 'b', meaning: 'Denominator — tells how many equal parts make 1 whole' },
        ],
        steps: [
          {
            heading: 'Whole Numbers Are Fractions Too',
            body: '3 whole pizzas with 1 piece per pizza is written 3/1.',
            mathTex: '\\frac{3}{1} = 3',
            visualHint: 'A denominator of 1 means nobody sliced the pizza yet!',
          },
        ],
      },
    ],
    labType: 'fraction-visual',
    labVariant: 'intro',
    labIntro:
      'Slice a glowing Pizza, stretch a Fraction Bar, and march along the 0–1 Number Line—all synchronized in real time!',
    discoveryQuests: [
      {
        id: 'g3-frac-q1',
        prompt: 'Build 3/4 (Denominator = 4, Numerator = 3) and inspect its position on the number line.',
        hint: 'Set Denominator to 4 and Numerator to 3.',
        xpReward: 45,
      },
      {
        id: 'g3-frac-q2',
        prompt: 'Make a complete Whole by matching Numerator = Denominator (e.g., 6/6 = 1).',
        hint: 'Match the top and bottom sliders at any denominator ≥ 2.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g3-frac-c1',
        type: 'scenario-choice',
        title: 'The Bigger Share',
        prompt:
          'Two identical brownies sit on the counter. You may take 1/3 of Brownie A or 1/6 of Brownie B. Which gives you MORE brownie?',
        options: [
          { label: '1/3 of Brownie A', feedback: 'Right! Splitting a brownie into 3 pieces makes pieces twice as big as splitting into 6!' },
          { label: '1/6 of Brownie B because 6 is larger than 3', feedback: 'Watch out! More cuts mean SMALLER individual pieces.' },
          { label: 'They are equal', feedback: '3 equal pieces vs. 6 equal pieces have different sizes.' },
          { label: 'Cannot tell without weighing', feedback: 'The problem tells us both brownies are identical!' },
        ],
        correctIndex: 0,
        hints: [
          'Would you rather share 1 brownie equally among 3 friends or 6 friends?',
          'Fewer cuts = bigger pieces.',
        ],
      },
      {
        id: 'g3-frac-c2',
        type: 'interactive-target',
        title: 'Three-Quarters Fuel Gauge',
        prompt: 'Fill the fraction bar to show 3/4 of a tank (0.75).',
        sliderLabel: 'Fraction of Tank',
        min: 0,
        max: 1,
        step: 0.25,
        initial: 0.25,
        target: 0.75,
        tolerance: 0.01,
        visualMode: 'fraction-bar',
        visualContext: { denom: 4 },
        hints: [
          '1/4 is 0.25; 2/4 is 0.50.',
          'Move to the 3rd quarter mark (0.75).',
        ],
        explanation: '3 equal parts out of 4 equals 3/4 = 0.75.',
      },
      {
        id: 'g3-frac-c3',
        type: 'numeric-input',
        title: 'Whole From Sixths',
        prompt: 'A chocolate bar is snapped into 6 equal sixths. How many sixths do you need to rebuild 1 whole bar?',
        answer: 6,
        unit: 'sixths',
        hints: [
          'Numerator must equal the denominator to make 1 whole.',
          '? / 6 = 1',
        ],
        explanation: '6/6 = 1 whole chocolate bar.',
      },
    ],
    transferChallenges: [
      {
        id: 'g3-frac-transfer-1',
        type: 'scenario-choice',
        title: 'Fresh Transfer: Flatbread Shares',
        prompt:
          'Two identical flatbreads come out of the oven. You may take 1/4 of Flatbread A or 1/8 of Flatbread B. Which gives you MORE flatbread?',
        options: [
          {
            label: '1/4 of Flatbread A',
            feedback:
              'Independent transfer verified! Cutting into 4 equal shares gives pieces twice as large as cutting into 8.',
          },
          {
            label: '1/8 of Flatbread B because 8 is larger than 4',
            feedback:
              'Watch out! More cuts mean SMALLER individual pieces, so 1/8 is half the size of 1/4.',
          },
          {
            label: 'Both shares are the exact same amount',
            feedback:
              '4 equal pieces vs. 8 equal pieces of identical flatbreads cannot be equal.',
          },
          {
            label: 'Cannot tell without measuring diameter',
            feedback: 'The problem tells us both flatbreads are identical!',
          },
        ],
        correctIndex: 0,
        hints: [
          'Would sharing 1 flatbread among 4 friends give larger slices than among 8 friends?',
          'Fewer equal cuts means bigger slices.',
        ],
      },
      {
        id: 'g3-frac-transfer-2',
        type: 'scenario-choice',
        title: 'Fresh Transfer: Watermelon Wedges',
        prompt:
          'Two identical watermelons are sliced fairly. Would 1/2 of Watermelon A or 1/5 of Watermelon B give you a larger piece?',
        options: [
          {
            label: '1/2 of Watermelon A',
            feedback:
              'Spot on! Sharing into 2 halves beats sharing into 5 fifths.',
          },
          {
            label: '1/5 of Watermelon B because 5 > 2',
            feedback:
              'Careful! A larger denominator splits the same melon into smaller slices.',
          },
          {
            label: 'They give the same size wedge',
            feedback: '2 equal wedges vs. 5 equal wedges have different sizes.',
          },
          {
            label: 'Neither is a fair share',
            feedback: 'Both melons are sliced fairly into equal parts.',
          },
        ],
        correctIndex: 0,
        hints: [
          'Compare splitting 1 whole melon with 2 people vs. 5 people.',
          'Smaller denominator means larger slices.',
        ],
      },
      {
        id: 'g3-frac-transfer-3',
        type: 'scenario-choice',
        title: 'Fresh Transfer: Ribbon Lengths',
        prompt:
          'Two identical craft ribbons are cut into equal strips. Which strip is LONGER: 1/5 of Ribbon A or 1/10 of Ribbon B?',
        options: [
          {
            label: '1/5 of Ribbon A',
            feedback:
              'Yes! Dividing into 5 equal strips gives twice the length of dividing into 10 strips.',
          },
          {
            label: '1/10 of Ribbon B because 10 is double 5',
            feedback:
              'Dividing by 10 cuts the ribbon into smaller pieces than dividing by 5!',
          },
          {
            label: 'Both strips have equal length',
            feedback: '1/5 is twice as long as 1/10.',
          },
          {
            label: '1/10 is longer only if cut vertically',
            feedback: 'Equal partitions of identical ribbons depend only on how many parts were cut.',
          },
        ],
        correctIndex: 0,
        hints: [
          'Think of folding a ribbon into 5 equal parts vs. 10 equal parts.',
          'Fewer folds = longer pieces.',
        ],
      },
    ],
    mapCoord: { col: 5, row: 0 },
  },
  {
    id: 'g3-area-perimeter',
    title: 'Area & Perimeter',
    shortTitle: 'Area & Perimeter',
    gradeLabel: 'Grades 3–4',
    gradeOrder: 5,
    realmId: 'sunstone-forge',
    stageId: 'concrete-builders',
    strand: 'geometry-spatial',
    tagline: 'Perimeter walks the outside fence; Area tiles the inside floor!',
    realWorldHook: 'Buying wooden fence boards vs. buying grass turf for a backyard.',
    prerequisites: ['g2-measurement-time', 'g3-multiplication-division'],
    crossLinks: [
      {
        targetId: 'g5-volume-3d',
        label: '2D Area Stacks Into 3D Volume',
        explanation: 'Find the floor area first, then multiply by height layers to get 3D volume!',
      },
      {
        targetId: 'g12-integrals',
        label: 'Counting Floor Tiles Evolves Into Integrals',
        explanation: 'Measuring flat space inside straight walls grows into Riemann sums under curves in Calculus!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Fence vs. Grass Sod',
        realLifeSetting: 'Backyard Garden',
        summaryByDepth: {
          story:
            'Perimeter is how much wooden fence you build around the edge to keep puppies in. Area is how many square grass tiles cover the muddy inside!',
          visual:
            'Perimeter measures 1D boundary length (units: m, ft); Area counts 2D unit squares covering the interior (units: m², ft²).',
          formal:
            'For a rectangle of dimensions $l \\times w$, $P = 2(l + w)$ (linear measure) and $A = l \\cdot w$ (planar Jordan measure).',
        },
        steps: [
          {
            heading: 'Walk Around the Border for Perimeter',
            body: 'Add all four sides: top + right + bottom + left.',
            mathTex: 'P = l + w + l + w = 2(l + w)',
            visualHint: 'Trace a glowing ant walking all the way around the outside edge.',
          },
          {
            heading: 'Multiply Rows × Columns for Area',
            body: 'A 4 m by 6 m patio holds 4 rows of 6 square tiles = 24 square meters.',
            mathTex: 'A = 4 \\times 6 = 24\\text{ m}^2',
            visualHint: 'Just like an array—count the square tiles inside!',
          },
        ],
        misconception: {
          myth: 'Shapes with the same area must always have the same perimeter.',
          truth: 'A 1×12 skinny hallway and a 3×4 cozy room both have Area = 12, yet their perimeters are 26 vs. 14!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Long & Skinny vs. Compact Square',
        realLifeSetting: 'Puppy Pen Design',
        summaryByDepth: {
          story:
            'With 12 square tiles, pushing them into a chunky 3×4 rectangle uses way less fence than stretching them into a 1×12 strip!',
          visual:
            'Clustering tiles into squares minimizes perimeter for a given area—the reason bubbles and honeycombs stay compact.',
          formal:
            'By AM-GM, among rectangles of fixed area $A$, perimeter $P = 2(l + A/l)$ is minimized at the square $l = \\sqrt{A}$.',
        },
        steps: [
          {
            heading: 'Compare 3×4 vs. 2×6',
            body: 'Both cover 12 squares! Yet 3×4 has perimeter 14 while 2×6 has perimeter 16.',
            mathTex: 'A_{3\\times4}=12,\\ P=14 \\quad|\\quad A_{2\\times6}=12,\\ P=16',
            visualHint: 'Interior shared edges don’t need outside fence!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Dimensions & Units',
        realLifeSetting: 'Blueprint Studio',
        summaryByDepth: {
          story:
            'Always label answers honestly: fence lengths are plain meters (m), while floor tiles are SQUARE meters (m²)!',
          visual:
            'Area formulas for triangles ($\\frac{1}{2}bh$) come directly from cutting a rectangle in half diagonally.',
          formal:
            'Rectangle $A = lw$, triangle $A = \\frac{1}{2}bh$, and composite polygons compute via additive decomposition.',
        },
        keyFormulaTex: 'P = 2(l + w), \\qquad A_{\\text{rect}} = l \\cdot w',
        symbolGuide: [
          { symbol: 'P', meaning: 'Perimeter — total distance around the boundary' },
          { symbol: 'A', meaning: 'Area — number of unit squares inside the boundary' },
        ],
        steps: [
          {
            heading: 'Work Backwards From Area',
            body: 'If a garden has Area = 28 m² and width = 4 m, its length must be 28 ÷ 4 = 7 m.',
            mathTex: 'l = \\frac{A}{w} = \\frac{28}{4} = 7\\text{ m}',
            visualHint: 'Division undoes multiplication to recover a missing side!',
          },
        ],
      },
    ],
    labType: 'area-array',
    labVariant: 'area-perimeter',
    labIntro:
      'Click grass tiles on the interactive Garden Grid to add or remove squares! Watch how the glowing orange Fence Perimeter changes differently from the green Turf Area.',
    discoveryQuests: [
      {
        id: 'g3-area-q1',
        prompt: 'Build a shape with an exact Area of 12 square units.',
        hint: 'Click tiles on the grid until Area = 12.',
        xpReward: 45,
      },
      {
        id: 'g3-area-q2',
        prompt: 'Keep Area = 12, and rearrange tiles to reach a Perimeter of 16 or more (a longer/thinner shape)!',
        hint: 'Try a 2×6 strip or an L-shape of 12 tiles instead of 3×4.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g3-area-c1',
        type: 'numeric-input',
        title: 'Dog Run Fence',
        prompt:
          'A rectangular dog run is 8 meters long and 5 meters wide. How many meters of FENCING (perimeter) do you need around the entire edge?',
        mathTex: 'P = 2(8 + 5) = ?',
        answer: 26,
        unit: 'm',
        hints: [
          'Remember a rectangle has TWO 8-meter sides and TWO 5-meter sides!',
          '8 + 5 + 8 + 5 = ?',
        ],
        explanation: 'Perimeter = 8 + 5 + 8 + 5 = 26 meters.',
      },
      {
        id: 'g3-area-c2',
        type: 'numeric-input',
        title: 'Missing Side of a Rug',
        prompt:
          'A rectangular rug covers 35 square feet (Area = 35 ft²) and is 5 feet wide. How many feet long is the rug?',
        answer: 7,
        unit: 'ft',
        hints: [
          'Length × 5 = 35.',
          'Divide 35 ÷ 5.',
        ],
        explanation: '35 ÷ 5 = 7 feet long.',
      },
      {
        id: 'g3-area-c3',
        type: 'scenario-choice',
        title: 'Same Turf, Different Fence',
        prompt:
          'Garden A is 4 m × 4 m. Garden B is 2 m × 8 m. Which statement is TRUE?',
        options: [
          { label: 'Both gardens have Area 16 m², but Garden B needs MORE fence (20 m vs. 16 m)', feedback: 'Spot on! Both cover 16 square meters, while the long 2×8 garden has a longer border.' },
          { label: 'Garden A has a bigger area than Garden B', feedback: 'Check: 4 × 4 = 16 and 2 × 8 = 16—the areas are equal!' },
          { label: 'Both gardens have the exact same perimeter', feedback: '4+4+4+4 = 16 m, while 2+8+2+8 = 20 m!' },
          { label: 'Garden A needs more fence than Garden B', feedback: 'Squares actually use the LEAST fence for a given area.' },
        ],
        correctIndex: 0,
        hints: [
          'Compute Area = l × w and Perimeter = 2(l + w) for both gardens.',
          '4×4=16 (P=16) vs. 2×8=16 (P=20).',
        ],
      },
    ],
    mapCoord: { col: 4, row: 2 },
  },
  {
    id: 'g4-equivalent-fractions',
    title: 'Equivalent & Comparing Fractions',
    shortTitle: 'Equiv. Fractions',
    gradeLabel: 'Grade 4',
    gradeOrder: 6,
    realmId: 'sunstone-forge',
    stageId: 'concrete-builders',
    strand: 'number-operations',
    tagline: 'Multiplying top and bottom by the same number cuts finer slices—same feast!',
    realWorldHook: 'Trading 1 half-dollar for 2 quarters, or 1/2 cup for 2 quarter-cups.',
    prerequisites: ['g3-fractions-intro'],
    crossLinks: [
      {
        targetId: 'g5-decimals-place',
        label: 'Tenths & Hundredths Are Equivalent Families',
        explanation: '$\\frac{3}{10} = \\frac{30}{100}$ is why $0.3 = 0.30$!',
      },
      {
        targetId: 'g6-ratios-rates',
        label: 'Equivalent Fractions = Equivalent Ratios',
        explanation: 'Scaling a fraction by $k/k$ is the exact engine behind equivalent ratios.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Double-Cut Sandwich',
        realLifeSetting: 'Lunchbox Kitchen',
        summaryByDepth: {
          story:
            'Eat 1/2 of a sandwich. Now slice both halves in half again—you now hold 2/4 of the sandwich, and your tummy gets the exact same bite!',
          visual:
            'Subdividing each existing part into $k$ equal sub-parts multiplies both numerator and denominator by $k$, multiplying by $k/k = 1$.',
          formal:
            'Rational equivalence $\\frac{a}{b} = \\frac{ka}{kb}$ ($k \\neq 0$) preserves value via multiplication by the multiplicative identity $1 = k/k$.',
        },
        steps: [
          {
            heading: 'Multiply by a Fancy Form of 1',
            body: '2/2, 3/3, and 4/4 all equal 1! Multiplying by 1 never changes a number’s size—only how it looks.',
            mathTex: '\\frac{2}{3} \\times \\frac{4}{4} = \\frac{8}{12}',
            visualHint: 'Same shaded bar, just with 4 times as many thin vertical lines.',
          },
          {
            heading: 'Compare Using Benchmark 1/2',
            body: 'Is 5/8 bigger than 2/5? 5/8 is MORE than half (4/8), while 2/5 is LESS than half (2.5/5)—so 5/8 wins!',
            mathTex: '\\frac{5}{8} > \\frac{1}{2} > \\frac{2}{5}',
            visualHint: 'Use 0, 1/2, and 1 as quick measuring posts before doing heavy math.',
          },
        ],
        misconception: {
          myth: 'To make an equivalent fraction, add the same number to top and bottom (e.g. 1/2 = (1+2)/(2+2) = 3/4).',
          truth: 'Adding changes the balance! Only MULTIPLYING (or dividing) top and bottom by the same factor keeps the value identical.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Laser Subdivider Bar',
        realLifeSetting: 'Prism Slicer',
        summaryByDepth: {
          story:
            'Watch a laser slice a 2/3 glowing bar horizontally into 2, 3, or 4 rows—the shaded area stays frozen while 2/3 morphs into 4/6, 6/9, and 8/12!',
          visual:
            'Horizontal subdivision leaves horizontal coverage unchanged while scaling total pieces and shaded pieces identically.',
          formal:
            'Area invariance under grid refinement demonstrates equivalence classes of $\\mathbb{Q}$.',
        },
        steps: [
          {
            heading: 'Simplify by Dividing Both',
            body: 'Run the laser in reverse! 6/9 divides top & bottom by 3 back down to simplest form 2/3.',
            mathTex: '\\frac{6 \\div 3}{9 \\div 3} = \\frac{2}{3}',
            visualHint: 'Glue 3 tiny slivers back into 1 chunky piece.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Common Denominator Blueprint',
        realLifeSetting: 'Measurement Lab',
        summaryByDepth: {
          story:
            'To compare 3/4 and 5/6 fairly, cut both into 12ths so every slice is the exact same size!',
          visual:
            'Finding a common multiple of both denominators lets you compare numerators directly.',
          formal:
            'Ordering $\\frac{a}{b}$ and $\\frac{c}{d}$ ($b,d > 0$) reduces to $ad \\lesseqgtr bc$ via common denominator $bd$.',
        },
        keyFormulaTex: '\\frac{a}{b} = \\frac{a \\cdot k}{b \\cdot k} \\qquad (k \\neq 0)',
        symbolGuide: [
          { symbol: 'k/k', meaning: 'A "fancy 1" that refines slice size without changing total amount' },
          { symbol: 'ad > bc', meaning: 'Cross-check showing a/b > c/d using common denominator bd' },
        ],
        steps: [
          {
            heading: 'Match Twelfths',
            body: '3/4 = 9/12 and 5/6 = 10/12, so 5/6 is larger by 1/12.',
            mathTex: '\\frac{9}{12} < \\frac{10}{12}',
            visualHint: 'Once denominators match, just compare top numbers!',
          },
        ],
      },
    ],
    labType: 'fraction-visual',
    labVariant: 'equivalent',
    labIntro:
      'Use the Equivalence Multiplier slider (×1 to ×6) to slice a fraction bar into finer pieces and verify that the shaded area stays 100% locked!',
    discoveryQuests: [
      {
        id: 'g4-equiv-q1',
        prompt: 'Start with 2/3 and multiply slices by ×4 to prove 2/3 = 8/12.',
        hint: 'Set Base Fraction to 2/3 and Multiplier k = 4.',
        xpReward: 45,
      },
      {
        id: 'g4-equiv-q2',
        prompt: 'Build 3/4 and test two different multipliers (×2 and ×3) to discover 6/8 and 9/12.',
        hint: 'Slide Base Fraction to 3/4 and move Multiplier k to 2 and 3.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g4-equiv-c1',
        type: 'numeric-input',
        title: 'Missing Equivalent Numerator',
        prompt: 'Fill in the missing top number so both bars cover the exact same length:',
        mathTex: '\\frac{3}{5} = \\frac{?}{20}',
        answer: 12,
        hints: [
          'What did we multiply 5 by to get 20? (5 × 4 = 20)',
          'Multiply the top number 3 by the exact same 4!',
        ],
        explanation: 'Multiplying top and bottom by 4 gives (3×4)/(5×4) = 12/20.',
      },
      {
        id: 'g4-equiv-c2',
        type: 'scenario-choice',
        title: 'Benchmark Halfway Test',
        prompt: 'Which fraction is GREATER than 1/2?',
        options: [
          { label: '5/8', feedback: 'Yes! Half of 8 is 4/8, and 5/8 is larger than 4/8.' },
          { label: '3/8', feedback: '3/8 is less than 4/8 (half).' },
          { label: '2/5', feedback: 'Half of 5 is 2.5, so 2/5 is shy of half.' },
          { label: '4/9', feedback: 'Half of 9 is 4.5, so 4/9 is just under half.' },
        ],
        correctIndex: 0,
        hints: [
          'Double the numerator and compare it to the denominator.',
          'For 5/8, 5 + 5 = 10, which is bigger than 8!',
        ],
      },
      {
        id: 'g4-equiv-c3',
        type: 'scenario-choice',
        title: 'Spot the Fake Equivalent',
        prompt: 'A student wrote 2/3 = 4/5 by adding +2 to both numbers. Why is this wrong?',
        options: [
          { label: 'Adding changes the ratio—you must multiply top & bottom by the same factor', feedback: 'Exactly! 2/3 ≈ 0.67 while 4/5 = 0.80—they are different amounts!' },
          { label: 'Because 4/5 is smaller than 2/3', feedback: 'Actually 4/5 (0.80) is bigger than 2/3 (0.67)—which proves they aren’t equal!' },
          { label: 'You can only add 1 to top and bottom', feedback: 'Adding 1 also breaks equivalence (2/3 ≠ 3/4).' },
          { label: 'It IS right because both changed by 2', feedback: 'Try slicing a pie: 2/3 of a pie is noticeably less than 4/5 of a pie!' },
        ],
        correctIndex: 0,
        hints: [
          'Does 2/3 of a pizza equal 4/5 of a pizza?',
          'Equivalent fractions scale by multiplication (k/k), not addition.',
        ],
      },
    ],
    mapCoord: { col: 6, row: 0 },
  },
  {
    id: 'g4-angles-lines',
    title: 'Angles, Lines & Symmetry',
    shortTitle: 'Angles & Symmetry',
    gradeLabel: 'Grade 4',
    gradeOrder: 6,
    realmId: 'sunstone-forge',
    stageId: 'concrete-builders',
    strand: 'geometry-spatial',
    tagline: 'An angle measures how wide two rays turn—not how long the arrows are drawn!',
    realWorldHook: 'Door hinges, skateboard ramps, Ferris wheel spokes, and butterfly wings.',
    prerequisites: ['g1-shapes-spatial', 'g2-measurement-time'],
    crossLinks: [
      {
        targetId: 'g8-pythagorean',
        label: 'The 90° Right Angle Is Special',
        explanation: 'Right triangles ($90^\\circ$) obey the famous $a^2 + b^2 = c^2$ law.',
      },
      {
        targetId: 'g8-transformations',
        label: 'Turns & Mirrors Become Coordinate Motion',
        explanation: 'Angles and lines of symmetry grow into geometric rotations and reflections.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Hinged Door',
        realLifeSetting: 'Treehouse Door',
        summaryByDepth: {
          story:
            'Open a door just a crack (Acute angle), open it square to the wall like an L (90° Right angle), or swing it wide past square (Obtuse angle)!',
          visual:
            'Angles measure rotation out of a full 360° circle; 90° is a quarter-turn, 180° is a straight half-turn.',
          formal:
            'An angle $\\theta \\in [0^\\circ, 360^\\circ]$ measures circular arc fraction $\\frac{\\theta}{360^\\circ}$ subtended between two co-initial rays.',
        },
        steps: [
          {
            heading: 'Four Landmark Angles',
            body: 'Acute (< 90°), Right (= 90°), Obtuse (90°–180°), and Straight (= 180°).',
            mathTex: '90^\\circ \\text{ Right} \\quad|\\quad 180^\\circ \\text{ Straight} \\quad|\\quad 360^\\circ \\text{ Full Spin}',
            visualHint: 'Use the corner of an index card to test any 90° right angle!',
          },
          {
            heading: 'Parallel vs. Perpendicular',
            body: 'Train tracks are Parallel (never meet); street crossroads meeting at 90° are Perpendicular.',
            visualHint: 'Parallel = "ll" in the word parallel!',
          },
        ],
        misconception: {
          myth: 'Drawing longer arrows makes an angle bigger.',
          truth: 'Whether a 45° slice comes from a tiny cupcake or a giant pizza, the corner opening is still 45°!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Additive Angle Wedges',
        realLifeSetting: 'Stained Glass Window',
        summaryByDepth: {
          story:
            'Snap a 35° wedge next to a 55° wedge—together they form an exact 90° square corner!',
          visual:
            'Adjacent non-overlapping angles add directly just like lengths on a ruler.',
          formal:
            'Complementary angles sum to $90^\\circ$ and supplementary angles sum to $180^\\circ$.',
        },
        steps: [
          {
            heading: 'Find the Missing Slice',
            body: 'If two angles form a straight 180° line and one is 130°, the other must be 180° - 130° = 50°.',
            mathTex: '180^\\circ - 130^\\circ = 50^\\circ',
            visualHint: 'A flat horizon line always measures 180°.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Mirror Lines of Symmetry',
        realLifeSetting: 'Origami Studio',
        summaryByDepth: {
          story:
            'Fold a paper heart down the middle—if both halves kiss perfectly without overhang, that crease is a line of symmetry!',
          visual:
            'A line of symmetry reflects every point on one side to an equidistant partner across the crease.',
          formal:
            'Reflectional symmetry exists when an isometric reflection across axis $\\ell$ maps figure $F$ onto itself.',
        },
        keyFormulaTex: '\\alpha + \\beta = 90^\\circ \\text{ (Comp.)}, \\qquad \\alpha + \\beta = 180^\\circ \\text{ (Supp.)}',
        symbolGuide: [
          { symbol: '^\\circ', meaning: 'Degree — 1/360th of a full circle turn' },
          { symbol: '\\perp', meaning: 'Perpendicular — lines crossing at exactly 90°' },
        ],
        steps: [
          {
            heading: 'Count Symmetry Lines',
            body: 'A non-square rectangle has 2 mirror lines (vertical & horizontal)—NOT the diagonal! A square has 4.',
            visualHint: 'Try folding a dollar bill corner-to-corner; the edges miss each other!',
          },
        ],
      },
    ],
    labType: 'geometry-transform',
    labVariant: 'angles',
    labIntro:
      'Rotate the glowing laser ray around a precision Brass Protractor! Measure acute, right, obtuse, and reflex angles, and test Complementary partners.',
    discoveryQuests: [
      {
        id: 'g4-angles-q1',
        prompt: 'Rotate the laser ray to lock onto an exact 90° Right Angle.',
        hint: 'Drag the ray or slider directly to 90°.',
        xpReward: 45,
      },
      {
        id: 'g4-angles-q2',
        prompt: 'Set an Obtuse angle (between 95° and 170°) and toggle "Show Supplement" to see its 180° partner!',
        hint: 'Move the angle above 90° and click the Supplement overlay.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g4-angles-c1',
        type: 'numeric-input',
        title: 'Straight Line Mystery',
        prompt:
          'Two angles sit side-by-side along a flat straight road (180°). One angle measures 115°. What is the other angle?',
        mathTex: '180^\\circ - 115^\\circ = ?',
        answer: 65,
        unit: '°',
        hints: [
          'A straight line always totals 180°.',
          'Subtract 115 from 180.',
        ],
        explanation: '180° - 115° = 65°.',
      },
      {
        id: 'g4-angles-c2',
        type: 'interactive-target',
        title: 'Aim the Solar Mirror',
        prompt: 'Turn the solar panel ray to an exact 45° half-right angle.',
        sliderLabel: 'Mirror Angle (°)',
        min: 0,
        max: 180,
        step: 5,
        initial: 10,
        target: 45,
        tolerance: 2,
        visualMode: 'angle-protractor',
        hints: [
          '45° is halfway between 0° and 90°.',
          'Set the slider to 45°.',
        ],
        explanation: '45° splits a 90° right corner cleanly in half.',
      },
      {
        id: 'g4-angles-c3',
        type: 'scenario-choice',
        title: 'Rectangle Fold Surprise',
        prompt: 'How many lines of mirror symmetry does a long (non-square) rectangle have?',
        options: [
          { label: '2 lines (down the middle vertically and horizontally)', feedback: 'Correct! Folding along the diagonal makes corners poke out unevenly.' },
          { label: '4 lines (including both diagonals)', feedback: 'Careful—a SQUARE has 4, but a long rectangle does not fold cleanly along diagonals!' },
          { label: '1 line', feedback: 'You can fold both top-to-bottom AND left-to-right.' },
          { label: '0 lines', feedback: 'Rectangles are quite symmetric—try folding one in half!' },
        ],
        correctIndex: 0,
        hints: [
          'Picture folding a rectangular sheet of notebook paper.',
          'Horizontal fold works, vertical fold works—does corner-to-corner line up?',
        ],
      },
    ],
    mapCoord: { col: 5, row: 2 },
  },
  {
    id: 'g4-multi-digit-ops',
    title: 'Multi-Digit Box Multiplication',
    shortTitle: 'Multi-Digit Ops',
    gradeLabel: 'Grade 4',
    gradeOrder: 6,
    realmId: 'sunstone-forge',
    stageId: 'concrete-builders',
    strand: 'number-operations',
    tagline: 'Every 2-digit product breaks cleanly into four friendly rectangle rooms!',
    realWorldHook: 'Calculating 24 × 16 concert seats or dividing 156 stickers among 4 kids.',
    prerequisites: ['g2-place-value-1000', 'g3-multiplication-division'],
    crossLinks: [
      {
        targetId: 'g9-polynomials-factoring',
        label: 'Exact Same Box Multiplies (x + 4)(x + 6)!',
        explanation: 'The 2×2 Partial Products area box is 100% identical to multiplying binomials in High School Algebra!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Four-Room Tile Courtyard',
        realLifeSetting: 'Architect’s Studio',
        summaryByDepth: {
          story:
            'To multiply 24 × 16, split 24 into (20 + 4) and 16 into (10 + 6). Now tile four easy rooms: 20×10, 20×6, 4×10, and 4×6, then add the four rooms!',
          visual:
            'The Area Box Model expands $(10a+b)(10c+d)$ into four partial products so no tens digit is ever forgotten.',
          formal:
            'Double application of distributivity decomposes $(a+b)(c+d) = ac + ad + bc + bd$.',
        },
        steps: [
          {
            heading: 'Compute All Four Rooms',
            body: 'For 24 × 16: 200 + 120 + 40 + 24 = 384!',
            mathTex: '24 \\times 16 = (20+4)(10+6) = 200 + 120 + 40 + 24 = 384',
            visualHint: 'Never skip the middle cross-rooms (20×6 and 4×10)!',
          },
          {
            heading: 'Chunky Long Division',
            body: 'To divide 156 ÷ 4, peel off easy chunks of 4: 4 × 30 = 120 leaves 36, and 4 × 9 = 36, so 30 + 9 = 39!',
            mathTex: '156 \\div 4 = (120 + 36) \\div 4 = 30 + 9 = 39',
            visualHint: 'Eat the elephant one friendly bite at a time!',
          },
        ],
        misconception: {
          myth: '24 × 16 equals (20 × 10) + (4 × 6) = 224.',
          truth: 'That misses TWO of the four rooms in the rectangle (20×6 and 4×10)! You must multiply EVERY part by EVERY part.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Algebra Preview in Disguise',
        realLifeSetting: 'Pattern Bridge',
        summaryByDepth: {
          story:
            'Notice how (20 + 4)(10 + 6) has the exact same 4-box shape you’ll use in 9th grade for (x + 4)(x + 6)!',
          visual:
            'Color-coding Hundreds (20×10), Tens strips (20×6, 4×10), and Ones corner (4×6) maps directly to $x^2$, $x$, and unit tiles.',
          formal:
            'Polynomial multiplication $(x+a)(x+b)$ is simply base-10 multiplication generalized to indeterminate base $x$.',
        },
        steps: [
          {
            heading: 'Check the Corner Sizes',
            body: 'Big square top-left (tens×tens), two medium strips, one tiny corner (ones×ones).',
            visualHint: 'All four pieces snap flush into one seamless rectangle.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Remainders in Real Life',
        realLifeSetting: 'Field Trip Buses',
        summaryByDepth: {
          story:
            'When 29 kids ride 4-seat vans, 29 ÷ 4 = 7 remainder 1. Should you round down or up? You need 8 vans so that 1 kid isn’t left behind!',
          visual:
            'Context decides what happens to a remainder: round up (vans), drop it (full gift bags), or share it as a fraction (cookies).',
          formal:
            'Euclidean division guarantees unique $q, r$ with $a = bq + r$, $0 \\le r < b$.',
        },
        keyFormulaTex: 'a = bq + r \\quad (0 \\le r < b)',
        symbolGuide: [
          { symbol: 'q', meaning: 'Quotient — number of complete groups' },
          { symbol: 'r', meaning: 'Remainder — leftover items smaller than one group' },
        ],
        steps: [
          {
            heading: 'Check With Estimation',
            body: 'Before trusting 24 × 16, estimate 20 × 20 = 400. Since 384 is close to 400, your answer makes sense!',
            visualHint: 'Always run a quick sanity estimate first.',
          },
        ],
      },
    ],
    labType: 'area-array',
    labVariant: 'box-model',
    labIntro:
      'Construct 2-digit × 2-digit multiplication problems inside a glowing 4-room Area Box! Watch each partial product light up and sum automatically.',
    discoveryQuests: [
      {
        id: 'g4-box-q1',
        prompt: 'Use the Area Box to compute 24 × 16 and verify all 4 partial products (200, 120, 40, 24).',
        hint: 'Set Factor A = 24 and Factor B = 16.',
        xpReward: 50,
      },
      {
        id: 'g4-box-q2',
        prompt: 'Build a product whose total exceeds 1,000 (e.g., 35 × 32).',
        hint: 'Slide both Factor A and Factor B above 32.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g4-box-c1',
        type: 'numeric-input',
        title: 'Four-Room Sum',
        prompt:
          'Using the Area Box for 23 × 14 = (20 + 3)(10 + 4), the four rooms are 200, 80, 30, and 12. What is the total product?',
        answer: 322,
        hints: [
          'Add 200 + 80 = 280.',
          'Now add 30 + 12 = 42 to 280.',
        ],
        explanation: '200 + 80 + 30 + 12 = 322.',
      },
      {
        id: 'g4-box-c2',
        type: 'numeric-input',
        title: 'Museum Van Remainders',
        prompt:
          '38 students are taking vans to the science museum. Each van holds at most 6 students. How many vans are needed so EVERY student gets a ride?',
        answer: 7,
        unit: 'vans',
        hints: [
          '6 vans hold 36 students (6 × 6 = 36).',
          'There are 2 leftover students who also need a van!',
        ],
        explanation: '38 ÷ 6 = 6 R 2, so 6 vans aren’t enough—you must round up to 7 vans.',
      },
      {
        id: 'g4-box-c3',
        type: 'scenario-choice',
        title: 'Spot the Missing Rooms',
        prompt: 'Why is 32 × 15 NOT equal to (30 × 10) + (2 × 5) = 310?',
        options: [
          { label: 'It forgot the two cross-terms: (30 × 5) and (2 × 10)', feedback: 'Bingo! Adding those missing 150 + 20 gives the true answer 480.' },
          { label: 'Because 30 × 10 is 3000', feedback: '30 × 10 is indeed 300; the bug is skipping the middle rooms!' },
          { label: 'Because you have to subtract 2 × 5', feedback: 'All four rooms add positively inside the rectangle.' },
          { label: 'It actually IS 310', feedback: 'Think: 32 × 10 alone is already 320, so 32 × 15 must be bigger than 320!' },
        ],
        correctIndex: 0,
        hints: [
          '32 × 10 is already 320—how could 32 × 15 be less than 320?',
          'Draw the 2×2 box for (30+2) by (10+5) and count all 4 boxes.',
        ],
      },
    ],
    mapCoord: { col: 4, row: 1 },
  },
  {
    id: 'g5-decimals-place',
    title: 'Decimals & Powers of 10',
    shortTitle: 'Decimals',
    gradeLabel: 'Grade 5',
    gradeOrder: 7,
    realmId: 'sunstone-forge',
    stageId: 'concrete-builders',
    strand: 'number-operations',
    tagline: 'Crossing the decimal point continues the exact same ×10 / ÷10 pattern into smaller slices!',
    realWorldHook: 'Olympic sprint times (9.58 s), dollars and cents ($4.25), and microscope scales.',
    prerequisites: ['g2-place-value-1000', 'g4-equivalent-fractions'],
    crossLinks: [
      {
        targetId: 'g8-exponents-scientific',
        label: 'Powers of 10 Become Scientific Notation',
        explanation: 'Shifting decimals by $\\times 10$ or $\\div 10$ leads directly to $10^6$ and $10^{-6}$ in science!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Olympic Stopwatch & Dollar Bills',
        realLifeSetting: 'Track & Field / Store',
        summaryByDepth: {
          story:
            'A $1 bill splits into 10 dimes (tenths = 0.1) or 100 pennies (hundredths = 0.01). That’s why $0.50 is MORE money than $0.25, and $0.3 is the same as $0.30!',
          visual:
            'Base-10 extends smoothly rightward past the decimal point: Ones (1) → Tenths (1/10) → Hundredths (1/100), shrinking by ÷10 each step.',
          formal:
            'Finite decimal expansions represent rational fractions with denominators $10^k$: $\\sum_{i=-k}^{m} d_i 10^i$.',
        },
        steps: [
          {
            heading: 'Compare Digit-by-Digit From Left',
            body: 'Which is larger: 0.4 or 0.35? Compare tenths first: 4 tenths beats 3 tenths! Think $0.40 vs. $0.35.',
            mathTex: '0.4 = 0.40 > 0.35',
            visualHint: '4 dimes beat 3 dimes and 5 pennies every time!',
          },
          {
            heading: 'Digits Shift When Multiplying by 10',
            body: 'Multiplying 3.4 × 10 slides every digit one seat LEFT into a 10× stronger column → 34!',
            mathTex: '3.4 \\times 10 = 34 \\qquad | \\qquad 3.4 \\div 10 = 0.34',
            visualHint: 'The columns stay bolted down; the digits glide left or right!',
          },
        ],
        misconception: {
          myth: '0.25 is bigger than 0.4 because 25 is bigger than 4.',
          truth: 'Always match place values! 0.4 is 40 hundredths (0.40), which is much bigger than 25 hundredths (0.25).',
        },
      },
      {
        lens: 'visual-pattern',
        title: '3D Slab, Rod & Tiny Cube',
        realLifeSetting: 'Micro-Scale Lab',
        summaryByDepth: {
          story:
            'Zoom in! Now the big flat 10×10 Slab equals ONE Whole (1.0), a Tenth is one thin Rod (0.1), and a Hundredth is one tiny Cube (0.01)!',
          visual:
            'Re-scaling the same 3D blocks proves that decimal structure is 100% identical to whole-number place value.',
          formal:
            'Self-similarity of base-10 under scalar re-indexing ($10^2 \\to 10^0$) highlights positional invariance.',
        },
        steps: [
          {
            heading: '10 Hundredth-Cubes Make 1 Tenth-Rod',
            body: 'Snap 10 tiny 0.01 cubes together to form one 0.10 rod.',
            mathTex: '10 \\times 0.01 = 0.10',
            visualHint: 'Same 10-for-1 trade, just zoomed inside a single unit!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Adding & Multiplying Decimals',
        realLifeSetting: 'Precision Ledger',
        summaryByDepth: {
          story:
            'Line up the decimal points when adding so tenths add with tenths and pennies add with pennies!',
          visual:
            'Aligning decimal points aligns identical place-value columns; multiplying tenths by tenths produces hundredths ($0.3 \\times 0.4 = 0.12$).',
          formal:
            '$(a \\cdot 10^{-m})(b \\cdot 10^{-n}) = (ab) \\cdot 10^{-(m+n)}$.',
        },
        keyFormulaTex: '0.1 = \\frac{1}{10}, \\qquad 0.01 = \\frac{1}{100}',
        symbolGuide: [
          { symbol: '0.1', meaning: 'One tenth (1 dime out of 1 dollar)' },
          { symbol: '0.01', meaning: 'One hundredth (1 penny out of 1 dollar)' },
        ],
        steps: [
          {
            heading: 'Why 0.3 × 0.4 = 0.12',
            body: '3/10 × 4/10 = 12/100 = 0.12! Two decimal places in the factors give two decimal places in the product.',
            mathTex: '0.3 \\times 0.4 = \\frac{3}{10} \\times \\frac{4}{10} = \\frac{12}{100} = 0.12',
            visualHint: 'A part of a part gets even smaller!',
          },
        ],
      },
    ],
    labType: 'base10-3d',
    labVariant: 'decimals',
    labIntro:
      'Zoom inside ONE Whole Slab (1.0) in 3D! Combine Tenth Rods (0.1) and Hundredth Cubes (0.01) to see decimal place value come alive.',
    discoveryQuests: [
      {
        id: 'g5-dec-q1',
        prompt: 'Build 1.35 in 3D (1 Whole Slab, 3 Tenth Rods, and 5 Hundredth Cubes).',
        hint: 'Set Wholes = 1, Tenths = 3, Hundredths = 5.',
        xpReward: 50,
      },
      {
        id: 'g5-dec-q2',
        prompt: 'Collect 10 Hundredth Cubes and click "Regroup 10 Hundredths → 1 Tenth"!',
        hint: 'Add Hundredths to 10+ and click the Regroup button.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g5-dec-c1',
        type: 'scenario-choice',
        title: 'Sprint Photo Finish',
        prompt:
          'Four sprinters finished with times: 10.4 s, 10.35 s, 10.42 s, and 10.39 s. Who ran the FASTEST (shortest) time?',
        options: [
          { label: '10.35 seconds', feedback: 'Yes! Think 10.40 vs 10.35—35 hundredths is faster than 40 hundredths!' },
          { label: '10.4 seconds', feedback: '10.4 equals 10.40, which is slower than 10.35 and 10.39.' },
          { label: '10.42 seconds', feedback: 'That is the slowest time of the four!' },
          { label: '10.39 seconds', feedback: 'Close, but 10.35 is 0.04 seconds faster than 10.39.' },
        ],
        correctIndex: 0,
        hints: [
          'Add a trailing zero to 10.4 so all numbers have two decimal places: 10.40.',
          'In racing, the SMALLEST time wins!',
        ],
      },
      {
        id: 'g5-dec-c2',
        type: 'numeric-input',
        title: 'Powers of 10 Shift',
        prompt: 'What is 4.65 × 10?',
        answer: 46.5,
        tolerance: 0.001,
        hints: [
          'Multiplying by 10 makes each place 10 times larger.',
          'Shift the digits one spot left (decimal point moves 1 right).',
        ],
        explanation: '4 ones × 10 becomes 40, and 0.65 × 10 becomes 6.5, giving 46.5.',
      },
      {
        id: 'g5-dec-c3',
        type: 'numeric-input',
        title: 'Multiply Tenths',
        prompt: 'A ribbon strip is 0.4 meters long and 0.3 meters wide. What is its area in square meters?',
        mathTex: '0.4 \\times 0.3 = ?',
        answer: 0.12,
        tolerance: 0.001,
        unit: 'm²',
        hints: [
          'Think 4/10 × 3/10.',
          '4 × 3 = 12, and tenths × tenths = hundredths!',
        ],
        explanation: '0.4 × 0.3 = 12/100 = 0.12 m².',
      },
    ],
    mapCoord: { col: 7, row: 0 },
  },
  {
    id: 'g5-fraction-ops',
    title: 'Operating With Fractions',
    shortTitle: 'Fraction Ops',
    gradeLabel: 'Grade 5',
    gradeOrder: 7,
    realmId: 'sunstone-forge',
    stageId: 'concrete-builders',
    strand: 'number-operations',
    tagline: 'Adding fractions matches slice sizes; multiplying fractions takes a part OF a part!',
    realWorldHook: 'Doubling or halving recipe measurements and tiling fractional floor spaces.',
    prerequisites: ['g4-equivalent-fractions', 'g3-area-perimeter'],
    crossLinks: [
      {
        targetId: 'g6-ratios-rates',
        label: 'Dividing Fractions Powers Unit Rates',
        explanation: 'Computing miles per hour when given $3/4$ mile in $1/2$ hour uses fraction division!',
      },
      {
        targetId: 'g7-probability',
        label: 'Compound Probability Multiplies Fractions',
        explanation: 'Chance of Heads AND Heads is $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$—literally an overlapping fraction grid!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Half of Half a Pan of Brownies',
        realLifeSetting: 'Corner Bakery',
        summaryByDepth: {
          story:
            'Only 2/3 of a brownie pan is left. You eat 3/4 of what’s left! Slice the pan one way into thirds and the other way into fourths—where your cuts overlap is 6/12 = 1/2 of the whole pan!',
          visual:
            'Addition requires common units (same denominators), whereas multiplication forms a 2D area overlap grid: $(a/b)\\times(c/d) = (ac)/(bd)$.',
          formal:
            'Rational arithmetic defines $\\frac{a}{b} + \\frac{c}{d} = \\frac{ad+bc}{bd}$ and $\\frac{a}{b}\\cdot\\frac{c}{d} = \\frac{ac}{bd}$, with division $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b}\\cdot\\frac{d}{c}$.',
        },
        steps: [
          {
            heading: 'Add Only Matching Units',
            body: 'You cannot add 1/2 + 1/3 directly until both speak "sixths": 3/6 + 2/6 = 5/6!',
            mathTex: '\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}',
            visualHint: 'Never add denominators! You don’t turn sixths into twelfths just by putting two slices on one plate.',
          },
          {
            heading: 'Multiplying Means "OF"',
            body: '1/2 × 3/4 means "take half OF 3/4", which shrinks to 3/8!',
            mathTex: '\\frac{1}{2} \\times \\frac{3}{4} = \\frac{3}{8}',
            visualHint: 'Look at the glowing overlapping corner in a 2×4 grid.',
          },
        ],
        misconception: {
          myth: 'To add 1/2 + 1/3, add tops and bottoms to get 2/5.',
          truth: 'Wait—2/5 (0.40) is SMALLER than 1/2 (0.50)! Adding two positive amounts can never shrink below what you started with!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Overlapping Curtains Grid',
        realLifeSetting: 'Stained Glass Grid',
        summaryByDepth: {
          story:
            'Shade 2/3 of a window vertically in Cyan and 3/4 horizontally in Amber. Where both colors overlap turns Emerald Green—count those squares!',
          visual:
            'Cross-hatching two orthogonal fraction bars visualizes $\\frac{a}{b} \\times \\frac{c}{d}$ directly as an area of $a\\cdot c$ out of $b\\cdot d$ tiny rectangles.',
          formal:
            'Unit square $[0,1]^2$ product measure models rational multiplication geometrically.',
        },
        steps: [
          {
            heading: 'Count Total Grid & Overlap',
            body: '3 columns × 4 rows = 12 tiny tiles total; 2 × 3 = 6 overlapping green tiles → 6/12 = 1/2!',
            mathTex: '\\frac{2}{3} \\times \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}',
            visualHint: 'Width × Height = Area, even for fractions!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Dividing Fractions = How Many Fit?',
        realLifeSetting: 'Ribbon Cutting',
        summaryByDepth: {
          story:
            'How many 1/4-meter ribbons can you snip from a 2-meter roll? Every 1 meter holds 4 pieces, so 2 meters hold 8 pieces!',
          visual:
            'Dividing by a fraction $< 1$ yields a LARGER quotient because many tiny pieces fit inside each whole.',
          formal:
            'Multiplicative inversion: dividing by $c/d$ multiplies by its reciprocal $d/c$ because $(c/d)(d/c)=1$.',
        },
        keyFormulaTex: '\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}, \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}',
        symbolGuide: [
          { symbol: '\\frac{d}{c}', meaning: 'Reciprocal — flips numerator and denominator' },
        ],
        steps: [
          {
            heading: 'Measure Fit Before Flipping',
            body: '3/4 ÷ 1/8 asks: how many eighths fit in three-fourths? Since 3/4 = 6/8, exactly 6 eighths fit!',
            mathTex: '\\frac{3}{4} \\div \\frac{1}{8} = \\frac{3}{4} \\times \\frac{8}{1} = 6',
            visualHint: 'Dividing by 1/8 is the same as multiplying by 8.',
          },
        ],
      },
    ],
    labType: 'fraction-visual',
    labVariant: 'multiply-add',
    labIntro:
      'Cross-shade a translucent Horizontal × Vertical Fraction Grid to discover fraction multiplication and common-denominator addition visually!',
    discoveryQuests: [
      {
        id: 'g5-fracops-q1',
        prompt: 'Multiply 2/3 × 3/4 on the overlapping grid and verify the 6 overlapping squares out of 12.',
        hint: 'Set Fraction A = 2/3 and Fraction B = 3/4 in Multiply mode.',
        xpReward: 50,
      },
      {
        id: 'g5-fracops-q2',
        prompt: 'Switch to Add (+) mode and combine 1/2 + 1/3 using the shared 6-part common grid.',
        hint: 'Toggle "Add Mode (+)" and set 1/2 + 1/3.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g5-fracops-c1',
        type: 'scenario-choice',
        title: 'Sanity Check on 1/2 + 1/3',
        prompt: 'What is 1/2 + 1/3?',
        options: [
          { label: '5/6', feedback: 'Yes! 3/6 + 2/6 = 5/6.' },
          { label: '2/5', feedback: 'Watch out: 2/5 is LESS than 1/2! You must find a common denominator (6).' },
          { label: '1/6', feedback: '1/6 is 1/2 MINUS 1/3, not plus!' },
          { label: '2/6', feedback: '1/2 = 3/6 and 1/3 = 2/6, so 3 + 2 = 5 sixths.' },
        ],
        correctIndex: 0,
        hints: [
          'Convert both halves and thirds into sixths.',
          '1/2 = 3/6 and 1/3 = 2/6.',
        ],
      },
      {
        id: 'g5-fracops-c2',
        type: 'numeric-input',
        title: 'Ribbon Snips',
        prompt:
          'You have 3 meters of ribbon and cut pieces that are each 1/4 meter long. How many pieces do you get?',
        mathTex: '3 \\div \\frac{1}{4} = ?',
        answer: 12,
        unit: 'pieces',
        hints: [
          'Each 1 meter makes 4 quarter-meter pieces.',
          '3 meters × 4 pieces per meter = ?',
        ],
        explanation: '3 ÷ (1/4) = 3 × 4 = 12 pieces.',
      },
      {
        id: 'g5-fracops-c3',
        type: 'interactive-target',
        title: 'Half of a Half',
        prompt: 'What fraction of a pan is 1/2 of 1/2? Set the slider to the resulting fraction.',
        sliderLabel: 'Resulting Fraction',
        min: 0,
        max: 1,
        step: 0.25,
        initial: 0.5,
        target: 0.25,
        tolerance: 0.01,
        visualMode: 'fraction-bar',
        visualContext: { denom: 4 },
        hints: [
          '1/2 × 1/2 = (1×1)/(2×2).',
          'That equals 1/4, or 0.25.',
        ],
        explanation: 'Half of a half is one quarter (1/4 = 0.25).',
      },
    ],
    mapCoord: { col: 7, row: 1 },
  },
  {
    id: 'g5-volume-3d',
    title: '3D Volume & Unit Cubes',
    shortTitle: '3D Volume',
    gradeLabel: 'Grade 5',
    gradeOrder: 7,
    realmId: 'sunstone-forge',
    stageId: 'concrete-builders',
    strand: 'geometry-spatial',
    tagline: 'Count the cubes on ONE floor layer, then multiply by how many layers stack up!',
    realWorldHook: 'Filling a fish tank with water, packing shipping boxes, and stacking cargo crates.',
    prerequisites: ['g3-area-perimeter', 'g1-shapes-spatial'],
    crossLinks: [
      {
        targetId: 'g10-3d-solids-surface',
        label: 'Base × Height Works for Cylinders & Prisms!',
        explanation: 'Every prism and cylinder shares the universal law $V = B \\cdot h$!',
      },
      {
        targetId: 'g8-slope-linear',
        label: 'Filling Tanks Traces Linear Growth',
        explanation: 'Adding one layer at a time increases volume at a steady constant rate.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Packing the Glass Aquarium',
        realLifeSetting: 'Shipping & Aquarium Lab',
        summaryByDepth: {
          story:
            'Pack a glass box with 1×1×1 sugar cubes! First cover the bottom floor (Length × Width), then stack identical floors high (× Height).',
          visual:
            'Volume counts 3D unit cubes (cm³, in³) filling interior space without gaps or overlaps.',
          formal:
            'Right rectangular prism volume $V = l \\cdot w \\cdot h = B \\cdot h$ extends 2D planar area $B = lw$ orthogonally along height $h$.',
        },
        steps: [
          {
            heading: 'Step 1: Tile the Base Layer',
            body: 'A 4 × 3 bottom holds 12 unit cubes in the first layer.',
            mathTex: 'B = 4 \\times 3 = 12\\text{ cubes per layer}',
            visualHint: 'This is just the 2D Area of the floor!',
          },
          {
            heading: 'Step 2: Stack the Layers',
            body: 'Stack 5 identical layers of 12 cubes to get 12 × 5 = 60 unit cubes!',
            mathTex: 'V = 12 \\times 5 = 60\\text{ cubic units}',
            visualHint: 'Think of stacking 5 identical trays of brownies.',
          },
        ],
        misconception: {
          myth: 'Counting only the visible cubes on the outside faces gives the volume.',
          truth: 'Corner cubes touch 3 faces and edge cubes touch 2, while hidden interior cubes sit inside! Always multiply $l \\times w \\times h$.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Layer-by-Layer Elevator',
        realLifeSetting: '3D Cube Forge',
        summaryByDepth: {
          story:
            'Watch the glass tank fill up one glowing floor at a time—each press of +1 Height adds another complete floor of $l \\times w$ cubes!',
          visual:
            'Slicing a box horizontally shows why $V = B \\times h$ works even if you turn the box on its side.',
          formal:
            'Associativity $(l \\cdot w) \\cdot h = l \\cdot (w \\cdot h)$ guarantees volume invariance regardless of which face serves as the base.',
        },
        steps: [
          {
            heading: 'Combine Two Boxes',
            body: 'For L-shaped buildings, slice into two clean rectangular prisms and add their volumes.',
            mathTex: 'V_{\\text{total}} = V_1 + V_2',
            visualHint: 'Same additive trick as composite 2D area, just in 3D!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Doubling Dimensions Surprise',
        realLifeSetting: 'Engineering Scale',
        summaryByDepth: {
          story:
            'Double the length, width, AND height of a toy box—how much more fits inside? Not 2 times, not 4 times, EIGHT times as much!',
          visual:
            'Scaling all 3 axes by 2 scales volume by $2 \\times 2 \\times 2 = 8$.',
          formal:
            'Homogeneous scaling by factor $k$ in $\\mathbb{R}^3$ scales volume by $k^3$.',
        },
        keyFormulaTex: 'V = l \\times w \\times h = B \\times h',
        symbolGuide: [
          { symbol: 'B', meaning: 'Base floor area (l × w)' },
          { symbol: 'h', meaning: 'Height (number of stacked layers)' },
        ],
        steps: [
          {
            heading: 'Check Cubic Units',
            body: 'Multiplying three lengths (cm × cm × cm) creates cubic centimeters (cm³).',
            visualHint: '3 dimensions → exponent of 3!',
          },
        ],
      },
    ],
    labType: 'polyhedra-3d',
    labVariant: 'volume',
    labIntro:
      'Fill a 3D glass aquarium with glowing unit cubes! Adjust Length, Width, and Height layers in real 3D WebGL space.',
    discoveryQuests: [
      {
        id: 'g5-vol-q1',
        prompt: 'Build a 3D prism with Volume = 24 cubic units (e.g., 4 × 3 × 2 or 3 × 2 × 4).',
        hint: 'Adjust Length, Width, and Height sliders until l × w × h = 24.',
        xpReward: 50,
      },
      {
        id: 'g5-vol-q2',
        prompt: 'Build a cube where Length = Width = Height = 3 (Volume = 27).',
        hint: 'Set all three dimension sliders to 3.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g5-vol-c1',
        type: 'numeric-input',
        title: 'Cargo Box Packing',
        prompt:
          'A shipping box is 5 units long, 3 units wide, and 4 units tall. How many 1×1×1 unit cubes fit completely inside?',
        mathTex: 'V = 5 \\times 3 \\times 4 = ?',
        answer: 60,
        unit: 'cubes',
        hints: [
          'Bottom layer holds 5 × 3 = 15 cubes.',
          'Multiply 15 cubes per layer by 4 layers high.',
        ],
        explanation: '5 × 3 = 15 cubes on the base, times 4 layers = 60 cubic units.',
      },
      {
        id: 'g5-vol-c2',
        type: 'numeric-input',
        title: 'Find the Aquarium Height',
        prompt:
          'A fish tank has a base area of 20 square inches and holds 100 cubic inches of water when full. How many inches tall is the tank?',
        mathTex: '20 \\times h = 100',
        answer: 5,
        unit: 'in',
        hints: [
          'Volume = Base Area × Height.',
          'Divide 100 ÷ 20.',
        ],
        explanation: '100 ÷ 20 = 5 inches tall.',
      },
      {
        id: 'g5-vol-c3',
        type: 'scenario-choice',
        title: 'The Doubled Toy Chest',
        prompt:
          'You double the length, double the width, AND double the height of a cube box. How does its volume change?',
        options: [
          { label: 'It becomes 8 times bigger (2 × 2 × 2)', feedback: 'Yes! Scaling all three 3D directions by 2 multiplies volume by 2³ = 8!' },
          { label: 'It becomes 2 times bigger', feedback: 'That only happens if you double ONE dimension, not all three.' },
          { label: 'It becomes 4 times bigger', feedback: '4× is for 2D area! In 3D there is a third dimension too.' },
          { label: 'It becomes 6 times bigger', feedback: 'Dimensions multiply (2 × 2 × 2), rather than adding (2 + 2 + 2).' },
        ],
        correctIndex: 0,
        hints: [
          'Test with a 1×1×1 cube (volume 1) turned into a 2×2×2 cube!',
          '2 × 2 × 2 = ?',
        ],
      },
    ],
    mapCoord: { col: 6, row: 2 },
  },
];
