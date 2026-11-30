import { ConceptNode } from '../types/curriculum';

export const CONCEPTS_K2: ConceptNode[] = [
  {
    id: 'k-counting',
    title: 'Counting & Cardinality',
    shortTitle: 'Counting',
    gradeLabel: 'Grade K',
    gradeOrder: 0,
    realmId: 'dawn-meadow',
    stageId: 'early-explorers',
    strand: 'number-operations',
    tagline: 'Every touch gets one number name, and the last name tells how many!',
    realWorldHook: 'Counting berries for a picnic basket or steps to the treehouse.',
    prerequisites: [],
    crossLinks: [
      {
        targetId: 'g2-data-pictographs',
        label: 'Counting Powers Data Charts',
        explanation: 'Tallying picture icons in a chart starts with reliable one-to-one counting.',
      },
      {
        targetId: 'g3-fractions-intro',
        label: 'Counting Whole Things vs. Equal Parts',
        explanation: 'First we count whole apples; later we count equal slices of one apple.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Picnic Berry Basket',
        realLifeSetting: 'Meadow Picnic',
        summaryByDepth: {
          story:
            'Tap each glowing strawberry once as it hops into your basket. The last number you whisper is the total inside!',
          visual:
            'One-to-one correspondence pairs each object with exactly one count; arranging items in a 10-frame lets your eyes recognize quantities instantly (subitizing).',
          formal:
            'Cardinality maps a finite set to a unique natural number $n \\in \\mathbb{N}$ via bijection with $\\{1, 2, \\dots, n\\}$, invariant under spatial rearrangement.',
        },
        steps: [
          {
            heading: 'Touch & Say Together',
            body: 'Point to one berry at a time so none are skipped or counted twice.',
            visualHint: 'Imagine an invisible bridge between each finger tap and one number word.',
          },
          {
            heading: 'Order Does Not Change Total',
            body: 'Count left-to-right or in a circle—if nothing enters or leaves, the final count stays identical.',
            mathTex: '5 \\text{ berries in a row} = 5 \\text{ berries in a circle}',
            visualHint: 'Scattering toys across a rug still leaves the exact same number of toys.',
          },
        ],
        misconception: {
          myth: 'Spreading blocks farther apart makes there be MORE blocks.',
          truth: 'Conservation of number: spacing changes how wide it looks, never how many there are!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'The Ten-Frame Parking Lot',
        realLifeSetting: 'Toy Car Garage',
        summaryByDepth: {
          story:
            'Imagine a cozy garage with 5 parking spots on top and 5 on the bottom. When the top row is full, you instantly see 5 without even counting!',
          visual:
            'A 2×5 ten-frame anchors numbers to landmark anchors 5 and 10, building instant visual subitizing.',
          formal:
            'Decomposing integers up to 20 relative to base anchors 5 and 10 accelerates mental complement arithmetic.',
        },
        steps: [
          {
            heading: 'Fill the Top Five First',
            body: 'A full top row always means 5. Two more on the bottom makes 5 and 2, which is 7!',
            mathTex: '7 = 5 + 2',
            visualHint: 'Picture one full hand of fingers plus 2 fingers on the other hand.',
          },
          {
            heading: 'Spot What Is Missing',
            body: 'If 1 parking spot is empty in a 10-car garage, there must be 9 cars parked inside.',
            mathTex: '10 - 1 = 9',
            visualHint: 'Empty spaces tell you the number just as fast as full spaces!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Symbols, Order & Comparisons',
        realLifeSetting: 'Treasure Ledger',
        summaryByDepth: {
          story:
            'Each number symbol is a secret badge for a size. Every step forward on the path adds one more!',
          visual:
            'Numerals 0–20 represent ordered magnitudes where each successor is $n + 1$, letting us compare More ($>$), Fewer ($<$), and Equal ($=$).',
          formal:
            'The Peano successor $S(n) = n + 1$ induces a total order on $\\mathbb{N}_0$, supporting trichotomy ($a < b$, $a = b$, or $a > b$).',
        },
        keyFormulaTex: 'n \\xrightarrow{+1} n + 1 \\qquad (8 > 5)',
        symbolGuide: [
          { symbol: '>', meaning: 'Greater than — the hungry alligator mouth opens toward the bigger group' },
          { symbol: '=', meaning: 'Equal — both groups have the exact same amount' },
        ],
        steps: [
          {
            heading: 'Compare Two Baskets',
            body: 'Line items up side-by-side in pairs; whichever line sticks out farther has more.',
            visualHint: 'Match one blue star to one gold star until one side runs out.',
          },
        ],
      },
    ],
    labType: 'base10-3d',
    labVariant: 'counting',
    labIntro:
      'Spawn colorful 3D star-cubes into glowing 10-frame trays! Watch how filling rows of 5 and 10 lets your eyes read numbers effortlessly.',
    discoveryQuests: [
      {
        id: 'k-counting-q1',
        prompt: 'Build the number 7 in 3D cubes (one full row of 5 plus 2 more).',
        hint: 'Click "+1 Cube" until the counter reads 7.',
        xpReward: 40,
      },
      {
        id: 'k-counting-q2',
        prompt: 'Fill a complete 10-frame with 10 glowing cubes, then reach 14!',
        hint: 'Keep adding cubes until you see one full 10-tray and 4 cubes in the next tray.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'k-counting-c1',
        type: 'scenario-choice',
        title: 'The Scattered Marbles',
        prompt:
          'Maya has 6 marbles lined up tightly. Her brother spreads the exact same marbles wide across the carpet. How many marbles are there now?',
        options: [
          { label: 'Still 6 marbles', feedback: 'Spot on! Moving objects apart changes space, not how many there are.' },
          { label: '8 marbles because the line is longer', feedback: 'Careful! A longer line only uses more space—no new marbles were added.' },
          { label: '4 marbles', feedback: 'Nothing was taken away, so the total cannot shrink.' },
          { label: 'It depends on how you count them', feedback: 'As long as each marble is counted once, the total is always 6!' },
        ],
        correctIndex: 0,
        hints: [
          'Did anyone add new marbles or take any away?',
          'Moving toys around on a table never changes the count.',
        ],
      },
      {
        id: 'k-counting-c2',
        type: 'numeric-input',
        title: 'Ten-Frame Muffin Tray',
        prompt:
          'A baker’s 10-slot muffin tray has 1 full row of 5 blueberry muffins and 3 more muffins on the bottom row. How many muffins are in the tray?',
        answer: 8,
        unit: 'muffins',
        hints: [
          'Start at 5 for the full top row and count up 3 more: 6, 7...',
          '5 + 3 = ?',
        ],
        explanation: 'A full top row is 5, plus 3 more makes 8 muffins (leaving 2 empty slots).',
      },
      {
        id: 'k-counting-c3',
        type: 'interactive-target',
        title: 'Fill the Trail Marker',
        prompt: 'Slide the counter to show 12 stepping stones—one full ten-frame and 2 extras.',
        sliderLabel: 'Stepping Stones',
        min: 0,
        max: 20,
        step: 1,
        initial: 3,
        target: 12,
        tolerance: 0,
        visualMode: 'number-line',
        hints: [
          '10 is one full ten-frame; go 2 steps past 10.',
          'Stop the slider right on 12.',
        ],
        explanation: '12 is 10 ones plus 2 more ones.',
      },
    ],
    mapCoord: { col: 0, row: 0 },
  },
  {
    id: 'k-place-value-10',
    title: 'Tens & Ones (Place Value)',
    shortTitle: 'Tens & Ones',
    gradeLabel: 'Grades K–1',
    gradeOrder: 1,
    realmId: 'dawn-meadow',
    stageId: 'early-explorers',
    strand: 'number-operations',
    tagline: 'Ten loose ones snap together into one super-brick called a Ten!',
    realWorldHook: 'Packing 10 crayons into one neat box instead of carrying 10 loose crayons.',
    prerequisites: ['k-counting'],
    crossLinks: [
      {
        targetId: 'g5-decimals-place',
        label: 'Same ×10 Rule Goes Smaller Too!',
        explanation: 'Just as 10 ones snap into 1 ten, splitting 1 whole into 10 parts creates tenths.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Crayon Boxes & Loose Crayons',
        realLifeSetting: 'Art Classroom',
        summaryByDepth: {
          story:
            'When you collect 10 loose crayons, snap them into 1 neat box! Now you can carry 24 crayons as just 2 boxes and 4 loose ones.',
          visual:
            'Grouping every 10 ones into 1 ten-rod lets two digits represent up to 99 efficiently: left digit = tens bundles, right digit = leftover ones.',
          formal:
            'Base-10 positional notation expresses $N = 10a + b$ with $a, b \\in \\{0,\\dots,9\\}$, where position determines multiplicative weight $10^k$.',
        },
        steps: [
          {
            heading: 'Bundle at Ten',
            body: 'Whenever ones reach 10, trade them for 1 ten-rod.',
            mathTex: '10 \\text{ ones} = 1 \\text{ ten}',
            visualHint: 'Imagine 10 tiny blocks clicking together like magnetic bricks.',
          },
          {
            heading: 'Read Left, Then Right',
            body: 'In 35, the 3 means 3 ten-rods (30), and the 5 means 5 single cubes.',
            mathTex: '35 = 30 + 5',
            visualHint: '3 rods tall and 5 tiny cubes beside them!',
          },
        ],
        misconception: {
          myth: 'In the number 42, the 4 just means 4 single blocks.',
          truth: 'Position gives power! A 4 in the tens seat means 4 bundles of ten, which is 40.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Tower Builders',
        realLifeSetting: 'Block Workshop',
        summaryByDepth: {
          story:
            'Green ten-towers stand tall while golden one-cubes sit beside them. Watch 10 little cubes fuse into one tall tower!',
          visual:
            'Visualizing tens as 10-tall rods and ones as unit cubes shows instantly why 42 is bigger than 24.',
          formal:
            'Lexicographic comparison begins at the most significant digit ($10^1$) before inspecting units ($10^0$).',
        },
        steps: [
          {
            heading: 'Compare Towers First',
            body: '41 has 4 towers; 29 has only 2 towers. Even though 9 > 1, 4 towers beat 2 towers!',
            mathTex: '41 > 29',
            visualHint: 'Check the biggest bundles before counting the loose crumbs.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Expanded Form Blueprint',
        realLifeSetting: 'Number Decoder',
        summaryByDepth: {
          story:
            'Stretch a two-digit number open like an accordion to see the hidden zero behind the tens digit!',
          visual:
            'Expanded form reveals the true value of each place: $47 = 40 + 7$.',
          formal:
            'Any two-digit integer decomposes uniquely as $d_1 \\cdot 10^1 + d_0 \\cdot 10^0$.',
        },
        keyFormulaTex: 'ab = 10a + b',
        symbolGuide: [
          { symbol: '10a', meaning: 'Value of the tens digit (bundles of 10)' },
          { symbol: 'b', meaning: 'Value of the ones digit (single units)' },
        ],
        steps: [
          {
            heading: 'Split & Add',
            body: 'Take 58 apart into 5 tens (50) and 8 ones (8).',
            mathTex: '58 = 50 + 8',
            visualHint: 'Slide the 8 away from 50 to reveal the 0 underneath.',
          },
        ],
      },
    ],
    labType: 'base10-3d',
    labVariant: 'tens-ones',
    labIntro:
      'Build numbers with 3D golden Ones cubes and teal Tens rods. Collect 10 loose cubes and hit "Regroup 10 → 1" to watch them fuse in 3D!',
    discoveryQuests: [
      {
        id: 'k-pv-q1',
        prompt: 'Add at least 10 single Ones cubes and press "Regroup 10 Ones → 1 Ten!" to fuse them into a Ten rod!',
        hint: 'Click "+1" under Ones Cubes until Ones ≥ 10, then click the glowing Regroup button.',
        xpReward: 50,
      },
      {
        id: 'k-pv-q2',
        prompt: 'Build the exact number 34 in 3D (3 Tens and 4 Ones).',
        hint: 'Use "+1 Ten" three times and "+1 One" four times.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'k-pv-c1',
        type: 'scenario-choice',
        title: 'Sticker Packs',
        prompt:
          'Leo has 3 full packs of 10 dinosaur stickers and 7 loose stickers on his desk. How many stickers does he have altogether?',
        options: [
          { label: '37 stickers', feedback: 'Yes! 3 tens (30) plus 7 ones equals 37 stickers.' },
          { label: '10 stickers', feedback: 'Remember each pack holds 10 stickers, not just 1!' },
          { label: '73 stickers', feedback: 'That swaps the tens and ones! Packs of 10 go in the tens place on the left.' },
          { label: '307 stickers', feedback: '3 packs of ten is 30, not 300.' },
        ],
        correctIndex: 0,
        hints: [
          'Count the 3 packs by tens: 10, 20, 30.',
          'Now add the 7 loose stickers to 30.',
        ],
      },
      {
        id: 'k-pv-c2',
        type: 'numeric-input',
        title: 'Hidden Tens Value',
        prompt: 'In the number 64, what is the TRUE value of the digit 6?',
        answer: 60,
        hints: [
          'The 6 sits in the tens place (6 bundles of ten).',
          'Count by tens six times: 10, 20, 30, 40, 50...',
        ],
        explanation: 'Because 6 is in the tens place, it stands for 6 tens, which is 60.',
      },
      {
        id: 'k-pv-c3',
        type: 'interactive-target',
        title: 'Build 25 on the Number Path',
        prompt: 'Adjust the slider to land on 2 tens and 5 ones.',
        sliderLabel: 'Target Number',
        min: 0,
        max: 40,
        step: 1,
        initial: 10,
        target: 25,
        tolerance: 0,
        visualMode: 'number-line',
        hints: [
          '2 tens is 20.',
          'Add 5 ones to 20 to reach 25.',
        ],
        explanation: '2 tens + 5 ones = 20 + 5 = 25.',
      },
    ],
    mapCoord: { col: 1, row: 0 },
  },
  {
    id: 'g1-addition-subtraction',
    title: 'Addition & Subtraction',
    shortTitle: 'Add & Subtract',
    gradeLabel: 'Grade 1',
    gradeOrder: 2,
    realmId: 'dawn-meadow',
    stageId: 'early-explorers',
    strand: 'number-operations',
    tagline: 'Joining groups leaps forward; taking apart or finding the gap hops backward!',
    realWorldHook: 'Passengers hopping on and off a neighborhood bus, or saving coins.',
    prerequisites: ['k-counting', 'k-place-value-10'],
    crossLinks: [
      {
        targetId: 'g6-integers-negatives',
        label: 'Same Hops Cross Below Zero!',
        explanation: 'Hopping left past 0 turns subtraction into negative numbers.',
      },
      {
        targetId: 'g7-linear-equations',
        label: 'Inverse Operations Undo Each Other',
        explanation: 'Knowing $8 + 5 = 13$ means $13 - 5 = 8$—the exact secret behind solving $x + 5 = 13$.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Meadow Bus Ride',
        realLifeSetting: 'Neighborhood Bus',
        summaryByDepth: {
          story:
            '8 bunnies ride the bus. At Oak Stop, 5 more hop on! Now count forward 5 hops to find 13 bunnies riding together.',
          visual:
            'Addition combines parts into a whole (forward jumps); subtraction removes a part or measures the difference between two values (backward jumps).',
          formal:
            'Addition and subtraction are inverse binary operations on $\\mathbb{Z}$: $a + b = c \\iff c - b = a$.',
        },
        steps: [
          {
            heading: 'Bridge Through 10!',
            body: 'To add 8 + 5, borrow 2 from the 5 to make a friendly 10, then add the leftover 3!',
            mathTex: '8 + 5 = (8 + 2) + 3 = 10 + 3 = 13',
            visualHint: 'Jump +2 to land safely on 10, then hop +3 more.',
          },
          {
            heading: 'Fact Families Are Cousins',
            body: 'One picture of 8, 5, and 13 gives four true sentences: two additions and two subtractions.',
            mathTex: '8+5=13,\\quad 13-5=8',
            visualHint: 'A triangle with 13 on top and 8, 5 on the bottom corners.',
          },
        ],
        misconception: {
          myth: 'You can switch numbers in subtraction too: 5 - 8 is the same as 8 - 5.',
          truth: 'Addition is commutative (8 + 5 = 5 + 8), but subtraction order matters! Taking 8 from 5 goes below zero.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Frog Hops on the Number Line',
        realLifeSetting: 'Lily Pad Pond',
        summaryByDepth: {
          story:
            'A glowing frog sits at the start number. Addition leaps right toward bigger numbers; subtraction leaps left!',
          visual:
            'Viewing numbers as positions along a continuous line reveals subtraction as both "take away" and "distance between two points".',
          formal:
            'Oriented displacement along the real line models $a + b$ as rightward translation and $a - b$ as signed distance from $b$ to $a$.',
        },
        steps: [
          {
            heading: 'Think Addition for Close Gaps',
            body: 'For 14 - 11, don’t hop back 11 tiny steps—just ask: how many hops from 11 up to 14? Only 3!',
            mathTex: '11 + \\boxed{3} = 14',
            visualHint: 'Measure the gap between 11 and 14 on the ruler.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Part-Part-Whole Blueprint',
        realLifeSetting: 'Balance Ledger',
        summaryByDepth: {
          story:
            'Two smaller puzzle pieces snap together to make one Whole bar!',
          visual:
            'Bar models clarify whether the unknown is the Whole ($p_1 + p_2 = ?$) or a Missing Part ($W - p_1 = ?$).',
          formal:
            'Additive equations $x + p = W$ resolve by subtracting the known part $p$ from the total $W$.',
        },
        keyFormulaTex: '\\text{Part}_1 + \\text{Part}_2 = \\text{Whole}',
        symbolGuide: [
          { symbol: '+', meaning: 'Join two parts together' },
          { symbol: '-', meaning: 'Take a part away or find the gap' },
        ],
        steps: [
          {
            heading: 'Spot the Missing Piece',
            body: 'If the whole bar is 15 and one part is 9, the other part must be 15 - 9 = 6.',
            mathTex: '9 + ? = 15 \\implies ? = 6',
            visualHint: 'Slide the 9-bar under the 15-bar and see what space remains.',
          },
        ],
      },
    ],
    labType: 'number-line-balance',
    labVariant: 'add-sub-hop',
    labIntro:
      'Launch the glowing frog along the Number Line and watch the synchronized Ten-Frame tiles light up as you add or subtract!',
    discoveryQuests: [
      {
        id: 'g1-add-q1',
        prompt: 'Switch to Add (+) mode and make a leap that bridges across 10 (start below 10, land above 10).',
        hint: 'Try Start = 8 and Jump = +5 to land on 13.',
        xpReward: 45,
      },
      {
        id: 'g1-add-q2',
        prompt: 'Switch to Subtract (-) mode and hop backward from 14 to land on 6.',
        hint: 'Set Start = 14, Mode = Subtract (-), and Jump = 8.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g1-add-c1',
        type: 'scenario-choice',
        title: 'Fireflies in the Jar',
        prompt:
          '9 fireflies are glowing in a jar. 6 more fly inside! How can we use a friendly 10 to find the total?',
        options: [
          { label: '15 fireflies (give 1 to 9 to make 10, plus 5 left)', feedback: 'Brilliant mental math! 9 + 6 = (9 + 1) + 5 = 15.' },
          { label: '14 fireflies', feedback: 'Check again: 9 + 1 is 10, and 6 minus 1 leaves 5, not 4.' },
          { label: '16 fireflies', feedback: 'That would be 10 + 6! Here we started at 9, one less than 10.' },
          { label: '3 fireflies', feedback: 'More fireflies flew IN, so we add rather than subtract.' },
        ],
        correctIndex: 0,
        hints: [
          '9 only needs 1 more to turn into 10.',
          'Take 1 from the 6 (leaving 5) and add 10 + 5.',
        ],
      },
      {
        id: 'g1-add-c2',
        type: 'numeric-input',
        title: 'Missing Puzzle Sticker',
        prompt:
          'A sticker book page holds 17 stickers when full. Nia has placed 9 stickers so far. How many more does she need?',
        mathTex: '9 + ? = 17',
        answer: 8,
        unit: 'stickers',
        hints: [
          'Jump from 9 up to 10 (that is 1), then from 10 to 17 (that is 7).',
          '1 + 7 = ?',
        ],
        explanation: 'From 9 to 10 is 1, and from 10 to 17 is 7, so 1 + 7 = 8 more stickers.',
      },
      {
        id: 'g1-add-c3',
        type: 'interactive-target',
        title: 'Frog Leap to 14',
        prompt: 'The frog starts at 6. Set the jump size so the frog lands on 14!',
        sliderLabel: 'Jump Size (+)',
        min: 1,
        max: 15,
        step: 1,
        initial: 3,
        target: 8,
        tolerance: 0,
        visualMode: 'number-line',
        visualContext: { start: 6 },
        hints: [
          'How far is 14 from 6?',
          '6 + 4 = 10, and 10 + 4 = 14, so jump 4 + 4.',
        ],
        explanation: 'Starting at 6, a jump of +8 lands right on 14.',
      },
    ],
    mapCoord: { col: 2, row: 0 },
  },
  {
    id: 'g1-shapes-spatial',
    title: '2D & 3D Shapes',
    shortTitle: 'Shapes & Solids',
    gradeLabel: 'Grades K–1',
    gradeOrder: 2,
    realmId: 'dawn-meadow',
    stageId: 'early-explorers',
    strand: 'geometry-spatial',
    tagline: 'Shapes are defined by their sides, corners, and faces—not which way they tilt!',
    realWorldHook: 'Tents, dice, soda cans, traffic cones, and soccer balls.',
    prerequisites: ['k-counting'],
    crossLinks: [
      {
        targetId: 'g3-fractions-intro',
        label: 'Partitioning Shapes Creates Fractions',
        explanation: 'Cutting a circle or rectangle into equal shares turns geometry into fractions.',
      },
      {
        targetId: 'g5-volume-3d',
        label: '3D Shapes Hold Volume',
        explanation: 'Understanding flat faces and box corners prepares you to pack unit cubes inside 3D solids.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Toy Box Explorers',
        realLifeSetting: 'Playroom & Architecture',
        summaryByDepth: {
          story:
            'A soup can rolls because it has curved sides (cylinder), while a block stacks cleanly because it has flat square faces (cube)!',
          visual:
            '2D shapes are flat (triangles, squares, circles) while 3D solids take up space with faces, edges, and vertices (corners).',
          formal:
            'Geometric figures are classified by invariant topological and metric attributes—edge count, angle regularity, and Euler characteristic $V - E + F = 2$ for convex polyhedra.',
        },
        steps: [
          {
            heading: 'Flat vs. Fat (2D vs. 3D)',
            body: 'A square is flat like a sheet of paper; a cube is 3D like a wooden die you can hold in your hand.',
            visualHint: 'Press a 3D cube onto wet sand—its footprint is a 2D square!',
          },
          {
            heading: 'Tilted Triangles Are Still Triangles',
            body: 'Even if a triangle stands on its pointy tip, it still has 3 straight sides and 3 corners.',
            visualHint: 'Spin a slice of pizza—it never turns into a circle!',
          },
        ],
        misconception: {
          myth: 'A square turned sideways like a diamond is no longer a square.',
          truth: 'Rotation never changes a shape! Four equal sides and four square corners make it a square at any angle.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Faces, Edges & Vertices',
        realLifeSetting: 'Crystal Forge',
        summaryByDepth: {
          story:
            'Touch a crystal’s flat walls (faces), straight creases (edges), and pointy tips (vertices)!',
          visual:
            'Every polyhedron obeys an astonishing cosmic secret discovered by Euler: Vertices minus Edges plus Faces always equals 2.',
          formal:
            'For any convex polyhedron, $V - E + F = 2$; e.g., a cube has $8 - 12 + 6 = 2$.',
        },
        steps: [
          {
            heading: 'Count a Cube’s Parts',
            body: 'A cube has 6 flat square faces (top, bottom, 4 walls), 12 straight edges, and 8 pointy corners.',
            mathTex: '8 - 12 + 6 = 2',
            visualHint: '4 corners on the roof + 4 corners on the floor = 8 corners.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Composing New Shapes',
        realLifeSetting: 'Pattern Tiles',
        summaryByDepth: {
          story:
            'Two triangles pushed together can build a square or a diamond! Big shapes are built out of smaller shapes.',
          visual:
            'Shape composition and decomposition build spatial flexibility needed for area, symmetry, and fractions.',
          formal:
            'Polygonal regions decompose into simplicial triangles; any $n$-gon triangulates into $n - 2$ triangles.',
        },
        keyFormulaTex: 'V - E + F = 2',
        symbolGuide: [
          { symbol: 'V', meaning: 'Vertices (pointy corners)' },
          { symbol: 'E', meaning: 'Edges (creases where two faces meet)' },
          { symbol: 'F', meaning: 'Faces (flat surfaces)' },
        ],
        steps: [
          {
            heading: 'Half a Square',
            body: 'Slice a square from corner to opposite corner to reveal two matching right triangles.',
            visualHint: 'Fold a square napkin diagonally to make a triangle!',
          },
        ],
      },
    ],
    labType: 'polyhedra-3d',
    labVariant: 'shapes',
    labIntro:
      'Rotate 3D shapes in space! Inspect Faces, glowing Edges, and golden Vertices on cubes, pyramids, cylinders, cones, and spheres.',
    discoveryQuests: [
      {
        id: 'g1-shapes-q1',
        prompt: 'Inspect the Cube and toggle the Vertices & Edges highlights to verify Euler’s formula (V=8, E=12, F=6).',
        hint: 'Select Cube and click both "Highlight Edges" and "Highlight Vertices".',
        xpReward: 45,
      },
      {
        id: 'g1-shapes-q2',
        prompt: 'Explore at least 3 different 3D solids (e.g., Square Pyramid, Cylinder, Cone).',
        hint: 'Click three different solid buttons in the 3D Shape Selector.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g1-shapes-c1',
        type: 'scenario-choice',
        title: 'The Tilted Road Sign',
        prompt:
          'A square wooden tile is rotated 45° so it balances on one corner like a diamond. What shape is it geometrically?',
        options: [
          { label: 'Still a square!', feedback: 'Correct! Rotating a shape never changes its equal sides or square corners.' },
          { label: 'A triangle', feedback: 'Count the sides—there are still 4 straight sides, not 3.' },
          { label: 'A circle', feedback: 'A circle has zero straight sides or corners.' },
          { label: 'A cube', feedback: 'A cube is a 3D solid with 6 faces; a flat tile is 2D.' },
        ],
        correctIndex: 0,
        hints: [
          'Does spinning your bedroom door turn it into a different shape?',
          'Count its 4 equal sides and 4 square corners.',
        ],
      },
      {
        id: 'g1-shapes-c2',
        type: 'numeric-input',
        title: 'Dice Painting',
        prompt: 'You want to paint a sticker on every flat face of one wooden cube. How many stickers do you need?',
        answer: 6,
        unit: 'faces',
        hints: [
          'Think of a standard board-game die—what is the highest number on it?',
          'Top, bottom, front, back, left, right.',
        ],
        explanation: 'A cube has 6 flat square faces.',
      },
      {
        id: 'g1-shapes-c3',
        type: 'scenario-choice',
        title: 'Which Solid Rolls & Stacks?',
        prompt:
          'Which 3D solid has two flat circular ends so it can stack upright like a tower, AND a curved side so it rolls when tipped over?',
        options: [
          { label: 'Cylinder', feedback: 'Yes! A soup can (cylinder) stacks flat on its circular bases and rolls sideways.' },
          { label: 'Sphere', feedback: 'A sphere rolls in every direction, so it cannot stack steadily on flat ends.' },
          { label: 'Cube', feedback: 'A cube stacks well, but its flat faces keep it from rolling smoothly.' },
          { label: 'Cone', feedback: 'A cone has only one flat circular base and a pointy tip, so you cannot stack another solid on top.' },
        ],
        correctIndex: 0,
        hints: [
          'Picture a soup can or drum.',
          'It has two flat circles (top & bottom) and a curved wall.',
        ],
      },
    ],
    mapCoord: { col: 1, row: 2 },
  },
  {
    id: 'g2-measurement-time',
    title: 'Measurement, Time & Coins',
    shortTitle: 'Measure & Time',
    gradeLabel: 'Grades 1–2',
    gradeOrder: 3,
    realmId: 'dawn-meadow',
    stageId: 'early-explorers',
    strand: 'geometry-spatial',
    tagline: 'Align zero cleanly, keep units the same size, and read clocks by 5s!',
    realWorldHook: 'Measuring a jump with a ruler, baking by the clock, and counting change.',
    prerequisites: ['k-counting', 'g1-addition-subtraction'],
    crossLinks: [
      {
        targetId: 'g3-area-perimeter',
        label: 'Length Leads to Perimeter & Area',
        explanation: 'Measuring individual sides with a ruler lets us add them for perimeter or multiply them for area.',
      },
      {
        targetId: 'g4-angles-lines',
        label: 'Clock Hands Turn Angles',
        explanation: 'Each hour turn on a clock sweeps out a 30° angle!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Honest Ruler & Meadow Clock',
        realLifeSetting: 'Carpenter’s Bench',
        summaryByDepth: {
          story:
            'Always start measuring right at the 0 mark—never at the edge of the plastic or at 1! And on a clock, each big number is a 5-minute leap for the long hand.',
          visual:
            'Length counts contiguous equal-sized intervals starting from 0; analog clocks combine an hour scale (1–12) with a minute scale (skip-counting by 5s).',
          formal:
            'Measurement is a metric homomorphism mapping physical extent to real multiples of a chosen standard unit $u$; shifting the origin requires computing $x_2 - x_1$.',
        },
        steps: [
          {
            heading: 'Count the Spaces, Not the Tick Marks',
            body: 'If a pencil starts at 2 cm and ends at 7 cm, count the spaces between: 7 - 2 = 5 cm long!',
            mathTex: '7 - 2 = 5\\text{ cm}',
            visualHint: 'Think of fence panels between posts—5 posts hold 4 panels!',
          },
          {
            heading: 'Skip-Count by 5s Around the Clock',
            body: 'The short hand points to the hour; the long minute hand multiplies each clock number by 5.',
            mathTex: '\\text{Minute hand on } 4 \\implies 4 \\times 5 = 20\\text{ minutes}',
            visualHint: '12 is :00, 3 is :15, 6 is :30, 9 is :45!',
          },
        ],
        misconception: {
          myth: 'If an object starts at the 1-inch mark and ends at 6, it is 6 inches long.',
          truth: 'Always subtract the starting mark! From 1 to 6 spans 6 - 1 = 5 inches.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Big Units vs. Small Units',
        realLifeSetting: 'Giant Steps vs. Baby Steps',
        summaryByDepth: {
          story:
            'Measuring a rug in tiny centimeters takes a BIGGER number than measuring the exact same rug in long meters!',
          visual:
            'Unit size and count are inversely related: smaller units require more copies to span the same length.',
          formal:
            'For fixed length $L = n_1 u_1 = n_2 u_2$, unit conversion scales inversely: $u_1 < u_2 \\implies n_1 > n_2$.',
        },
        steps: [
          {
            heading: 'Smaller Tools Need More Taps',
            body: '100 centimeters fit inside just 1 meter stick.',
            mathTex: '1\\text{ m} = 100\\text{ cm}',
            visualHint: 'A paperclip takes many copies to cross a desk; a ruler takes only two.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Intervals & Coin Sums',
        realLifeSetting: 'Market Stall',
        summaryByDepth: {
          story:
            'Coins let us combine 25¢, 10¢, 5¢, and 1¢ skip-counts to reach any price!',
          visual:
            'Counting mixed coins applies grouped skip-counting from largest denomination down to smallest.',
          formal:
            'Linear combinations $25q + 10d + 5n + p$ represent integer cents cleanly using greedy grouping.',
        },
        keyFormulaTex: '\\text{Length} = x_{\\text{end}} - x_{\\text{start}}',
        symbolGuide: [
          { symbol: 'x_{end}', meaning: 'Mark where the object finishes on the ruler' },
          { symbol: 'x_{start}', meaning: 'Mark where the object begins (usually 0)' },
        ],
        steps: [
          {
            heading: 'Start with Quarters & Dimes',
            body: 'Two quarters (50¢) + one dime (10¢) + one nickel (5¢) = 65¢.',
            mathTex: '25 + 25 + 10 + 5 = 65\\text{¢}',
            visualHint: 'Always sort coins from biggest value to smallest before adding.',
          },
        ],
      },
    ],
    labType: 'number-line-balance',
    labVariant: 'clock-ruler',
    labIntro:
      'Spin the hands of an interactive Meadow Clock and slide a pencil along the Broken Ruler (starting past 0!) to master true length and time.',
    discoveryQuests: [
      {
        id: 'g2-measure-q1',
        prompt: 'Set the Meadow Clock to show 3:35 (hour near 3–4, minute hand on 7).',
        hint: 'Set Hour = 3 and drag Minute to 35.',
        xpReward: 50,
      },
      {
        id: 'g2-measure-q2',
        prompt: 'Shift the pencil’s start off 0 and adjust its length to 6 cm on the ruler.',
        hint: 'Slide Start Position > 0 and set Pencil Length = 6.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g2-measure-c1',
        type: 'numeric-input',
        title: 'The Broken Ruler Trick',
        prompt:
          'Mia’s ruler snapped off at the start! She lines up a leaf starting at the 3 cm mark, and the tip reaches the 11 cm mark. How many centimeters long is the leaf?',
        mathTex: '11 - 3 = ?',
        answer: 8,
        unit: 'cm',
        hints: [
          'Do not read 11—the leaf did not start at 0!',
          'Subtract the starting mark (3) from the ending mark (11).',
        ],
        explanation: 'Counting the spaces from 3 cm to 11 cm gives 11 - 3 = 8 cm.',
      },
      {
        id: 'g2-measure-c2',
        type: 'scenario-choice',
        title: 'Afternoon Train Clock',
        prompt:
          'The short hour hand is halfway between 4 and 5, and the long minute hand points straight down at the 6. What time is it?',
        options: [
          { label: '4:30', feedback: 'Yes! Halfway past 4 is hour 4, and 6 × 5 = 30 minutes.' },
          { label: '4:06', feedback: 'The minute hand counts by 5s, not 1s! 6 on the clock means 30 minutes.' },
          { label: '5:30', feedback: 'The hour hand has not reached 5 yet—it is halfway between 4 and 5.' },
          { label: '6:20', feedback: 'You swapped the short hour hand and long minute hand!' },
        ],
        correctIndex: 0,
        hints: [
          'Between 4 and 5 means the hour is still 4.',
          'Skip-count by 5s up to the 6: 5, 10, 15, 20, 25...',
        ],
      },
      {
        id: 'g2-measure-c3',
        type: 'numeric-input',
        title: 'Coin Pouch',
        prompt:
          'You have 1 quarter (25¢), 2 dimes (10¢ each), and 1 nickel (5¢). How many cents do you have in total?',
        answer: 50,
        unit: 'cents',
        hints: [
          'Start with 25, then add 10 twice: 35, 45.',
          'Add the final 5¢ nickel to 45.',
        ],
        explanation: '25 + 10 + 10 + 5 = 50 cents (half a dollar).',
      },
    ],
    mapCoord: { col: 2, row: 2 },
  },
  {
    id: 'g2-place-value-1000',
    title: 'Hundreds & Regrouping',
    shortTitle: 'Place Value 1000',
    gradeLabel: 'Grade 2',
    gradeOrder: 3,
    realmId: 'dawn-meadow',
    stageId: 'early-explorers',
    strand: 'number-operations',
    tagline: 'Ten tens snap into a flat Hundred-plate—unlocking numbers to 1,000!',
    realWorldHook: 'Ticket bundles at an arcade: 100-sheets, 10-strips, and single tickets.',
    prerequisites: ['k-place-value-10'],
    crossLinks: [
      {
        targetId: 'g4-multi-digit-ops',
        label: 'Place Value Powers Multi-Digit Math',
        explanation: 'Splitting 342 into 300 + 40 + 2 is how large multiplication and addition stay effortless.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Arcade Ticket Sheets',
        realLifeSetting: 'Starlight Arcade',
        summaryByDepth: {
          story:
            '10 loose tickets tape into a 10-strip. 10 strips glue into a big 100-sheet! Now 325 tickets is just 3 big sheets, 2 strips, and 5 singles.',
          visual:
            'Each move left multiplies unit size by 10: 1 cube → 10-rod → 100-flat → 1000-cube.',
          formal:
            'Three-digit numbers expand as $100a + 10b + c$, where carrying/borrowing trades $10 \\cdot 10^k = 10^{k+1}$ across adjacent columns.',
        },
        steps: [
          {
            heading: 'Add Hundreds, Tens, Ones Separately',
            body: 'To add 240 + 135, combine 200+100=300, 40+30=70, and 0+5=5 → 375!',
            mathTex: '(200+100) + (40+30) + 5 = 375',
            visualHint: 'Stack the big flat sheets first, then rods, then tiny cubes.',
          },
          {
            heading: 'Borrow a Ten When Needed',
            body: 'In 324 - 118, you cannot take 8 ones from 4 ones—so crack open 1 ten-rod into 10 loose cubes to get 14 ones!',
            mathTex: '2\\text{ tens } 4\\text{ ones} = 1\\text{ ten } 14\\text{ ones}',
            visualHint: 'Same total value, just unbundled for trading!',
          },
        ],
        misconception: {
          myth: 'The zero in 405 means nothing, so you can write 45 instead.',
          truth: 'Zero is a crucial placeholder! Without 0 in the tens seat, 4 hundreds slips down to 4 tens.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Flats, Rods & Cubes',
        realLifeSetting: '3D Block Foundry',
        summaryByDepth: {
          story:
            'Watch 10 green rods snap side-by-side to form a shimmering 10×10 coral Hundred-flat!',
          visual:
            'Geometric scaling (1D rod → 2D flat → 3D block) links powers of 10 directly to spatial dimensions.',
          formal:
            'Base-10 blocks concretize $10^0, 10^1, 10^2, 10^3$ as point, line, square, and cube.',
        },
        steps: [
          {
            heading: 'Ten 10s Make 100',
            body: 'Lay 10 rods of 10 side-by-side to cover a 10×10 square of 100 units.',
            mathTex: '10 \\times 10 = 100',
            visualHint: 'A full flat tile is 10 rows of 10.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Base-10 Column Trading',
        realLifeSetting: 'Bank Vault',
        summaryByDepth: {
          story:
            'Every column can hold at most 9 blocks. The moment you hit 10, trade up to the neighbor on the left!',
          visual:
            'Regrouping preserves equality while keeping every digit inside 0–9.',
          formal:
            'Addition with carry enforces canonical base-10 representation $\\sum d_i 10^i$ with $0 \\le d_i < 10$.',
        },
        keyFormulaTex: '10 \\times \\text{Ones} = 1\\text{ Ten}, \\quad 10 \\times \\text{Tens} = 1\\text{ Hundred}',
        symbolGuide: [
          { symbol: '10^2', meaning: 'Hundreds place (100)' },
          { symbol: '10^1', meaning: 'Tens place (10)' },
          { symbol: '10^0', meaning: 'Ones place (1)' },
        ],
        steps: [
          {
            heading: 'Check Placeholder Zeros',
            body: '3 hundreds + 0 tens + 7 ones writes as 307.',
            mathTex: '300 + 7 = 307',
            visualHint: 'An empty tens tray still gets a 0 seat-holder.',
          },
        ],
      },
    ],
    labType: 'base10-3d',
    labVariant: 'hundreds',
    labIntro:
      'Explore 3D Hundred-flats, Ten-rods, and One-cubes! Regroup 10 ones into a ten, and 10 tens into a 100-flat!',
    discoveryQuests: [
      {
        id: 'g2-pv1000-q1',
        prompt: 'Stack 10 Ten-rods and press "Regroup 10 Tens → 1 Hundred" to build a 3D Hundred-flat!',
        hint: 'Add Tens until Tens ≥ 10, then click the Regroup Tens button.',
        xpReward: 50,
      },
      {
        id: 'g2-pv1000-q2',
        prompt: 'Represent the number 235 in 3D (2 Hundreds, 3 Tens, 5 Ones).',
        hint: 'Set Hundreds = 2, Tens = 3, Ones = 5.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g2-pv1000-c1',
        type: 'numeric-input',
        title: 'Placeholder Puzzle',
        prompt: 'What number has 5 hundreds, 0 tens, and 8 ones?',
        answer: 508,
        hints: [
          'Put 5 in the hundreds spot, 0 in the empty tens spot, and 8 in the ones spot.',
          '500 + 8 = ?',
        ],
        explanation: '500 + 0 + 8 = 508. The 0 holds the tens place open.',
      },
      {
        id: 'g2-pv1000-c2',
        type: 'scenario-choice',
        title: 'Unbundling to Subtract',
        prompt:
          'To solve 243 - 127, we need to subtract 7 ones from 3 ones. What smart trade can we make?',
        options: [
          { label: 'Trade 1 ten for 10 ones, turning 4 tens 3 ones into 3 tens 13 ones', feedback: 'Yes! The total stays 243, and now 13 - 7 = 6 ones easily!' },
          { label: 'Flip 3 - 7 into 7 - 3 = 4', feedback: 'Careful! Flipping digits downward gives the wrong answer.' },
          { label: 'Cross out the 3 and ignore the 7', feedback: 'We cannot ignore 7 ones—they still need to be subtracted.' },
          { label: 'Trade 1 hundred for 10 ones', feedback: '1 hundred equals 100 ones (or 10 tens), not 10 ones!' },
        ],
        correctIndex: 0,
        hints: [
          'Borrow from the next neighbor to the left: the tens place!',
          '1 ten opens up into 10 ones, so 3 ones becomes 13 ones.',
        ],
      },
      {
        id: 'g2-pv1000-c3',
        type: 'numeric-input',
        title: 'Ticket Sheet Total',
        prompt: 'How many total tickets are in 14 strips of 10 tickets?',
        mathTex: '14 \\times 10 = ?',
        answer: 140,
        unit: 'tickets',
        hints: [
          '10 strips make 100, plus 4 more strips make 40.',
          '100 + 40 = ?',
        ],
        explanation: '10 tens make 1 hundred and 4 tens remain, giving 140.',
      },
    ],
    mapCoord: { col: 3, row: 0 },
  },
  {
    id: 'g2-equal-groups',
    title: 'Equal Groups & Early Arrays',
    shortTitle: 'Equal Groups',
    gradeLabel: 'Grade 2',
    gradeOrder: 3,
    realmId: 'dawn-meadow',
    stageId: 'early-explorers',
    strand: 'algebra-functions',
    tagline: 'Rows of equal size turn repeated adding into tidy rectangular grids!',
    realWorldHook: 'Eggs in a carton, muffins in a baking pan, and seats in a movie theater.',
    prerequisites: ['g1-addition-subtraction'],
    crossLinks: [
      {
        targetId: 'g3-multiplication-division',
        label: 'Equal Rows Become Multiplication',
        explanation: '3 rows of 4 eggs IS $3 \\times 4$!',
      },
      {
        targetId: 'g3-area-perimeter',
        label: 'Arrays Measure Area',
        explanation: 'Counting squares in a rectangular array is how we measure area.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Bakery Muffin Pan',
        realLifeSetting: 'Morning Bakery',
        summaryByDepth: {
          story:
            'A muffin pan has 3 neat rows, and every row holds 4 muffins! Instead of counting 1-by-1, skip-count by rows: 4, 8, 12!',
          visual:
            'Rectangular arrays organize equal groups into rows and columns, revealing even/odd pairing and repeated addition.',
          formal:
            'Cartesian grids of $r$ rows by $c$ columns visualize repeated addition $\\sum_{i=1}^r c$ as the foundation of multiplication.',
        },
        steps: [
          {
            heading: 'Check Every Row Is Equal',
            body: 'Skip-counting only works fairly when each group has the exact same count.',
            mathTex: '4 + 4 + 4 = 12',
            visualHint: 'Look across each shelf—all shelves hold 4.',
          },
          {
            heading: 'Even vs. Odd Partners',
            body: 'Numbers that form 2 equal rows with zero leftover dot are EVEN; one lone dot left over makes ODD!',
            mathTex: '8 = 4 + 4\\text{ (Even)},\\quad 9 = 4 + 4 + 1\\text{ (Odd)}',
            visualHint: 'Pair everyone up for a buddy walk—does anyone stand alone?',
          },
        ],
        misconception: {
          myth: 'Adding a 3-by-4 pan means 3 + 4 = 7 muffins.',
          truth: '3 and 4 are the dimensions (3 rows of 4 each), so we add 4 three times: 4 + 4 + 4 = 12!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Turn the Tray Sideways!',
        realLifeSetting: 'Cookie Sheet Spin',
        summaryByDepth: {
          story:
            'Spin a pan of 3 rows of 4 muffins sideways—now it has 4 rows of 3 muffins, and zero muffins fell out!',
          visual:
            'Rotating an $r \\times c$ array by $90^\\circ$ visually proves that 3 groups of 4 equals 4 groups of 3.',
          formal:
            'Grid transposition demonstrates commutativity of repeated equal summation: $r \\cdot c = c \\cdot r$.',
        },
        steps: [
          {
            heading: 'Rows Become Columns',
            body: '3 + 3 + 3 + 3 = 12 and 4 + 4 + 4 = 12 describe the very same rectangle.',
            mathTex: '4+4+4 = 3+3+3+3',
            visualHint: 'Count down columns OR across rows—same total!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Skip-Counting Sequences',
        realLifeSetting: 'Stepping Stones',
        summaryByDepth: {
          story:
            'Leap-frog in equal steps (by 2s, 5s, or 10s) to race across the number trail!',
          visual:
            'Constant step sequences $a, 2a, 3a, \\dots$ form the earliest linear arithmetic patterns.',
          formal:
            'Arithmetic progression $a_n = n \\cdot d$ grows linearly by common difference $d$.',
        },
        keyFormulaTex: '\\text{Total} = \\underbrace{c + c + \\dots + c}_{r \\text{ times}}',
        symbolGuide: [
          { symbol: 'r', meaning: 'Number of equal rows (groups)' },
          { symbol: 'c', meaning: 'Number of items inside each row' },
        ],
        steps: [
          {
            heading: 'Write the Repeated Sum',
            body: '5 bags with 2 apples each becomes 2 + 2 + 2 + 2 + 2 = 10.',
            mathTex: '2+2+2+2+2 = 10',
            visualHint: 'Say five "2s" out loud: 2, 4, 6, 8, 10!',
          },
        ],
      },
    ],
    labType: 'area-array',
    labVariant: 'equal-groups',
    labIntro:
      'Arrange glowing tiles into neat Rows and Columns! Rotate the array to see why 3 rows of 5 equals 5 rows of 3.',
    discoveryQuests: [
      {
        id: 'g2-groups-q1',
        prompt: 'Build an array of 4 rows with 5 tiles in each row (total 20).',
        hint: 'Set Rows = 4 and Columns = 5.',
        xpReward: 45,
      },
      {
        id: 'g2-groups-q2',
        prompt: 'Click "Rotate 90°" to swap rows and columns and prove the total stays unchanged!',
        hint: 'Press the Rotate Array button once you have unequal rows and columns.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g2-groups-c1',
        type: 'numeric-input',
        title: 'Egg Carton Math',
        prompt: 'An egg carton has 2 rows with 6 eggs in each row. How many eggs are in the carton?',
        mathTex: '6 + 6 = ?',
        answer: 12,
        unit: 'eggs',
        hints: [
          'Add 6 for the top row plus 6 for the bottom row.',
          '6 + 6 = ?',
        ],
        explanation: '2 rows of 6 eggs equals 6 + 6 = 12 eggs.',
      },
      {
        id: 'g2-groups-c2',
        type: 'scenario-choice',
        title: 'Even or Odd Buddies?',
        prompt: '15 kids line up in pairs of 2 to walk to the museum. Will everyone have a buddy?',
        options: [
          { label: 'No, 15 is odd—1 kid will have no partner', feedback: 'Right! 7 pairs make 14, leaving 1 kid extra.' },
          { label: 'Yes, 15 is even', feedback: 'Check by counting by 2s: 2, 4, 6, 8, 10, 12, 14, 16—it skips right over 15!' },
          { label: 'No, 3 kids will be left over', feedback: 'You can pair 14 kids into 7 pairs, so only 1 kid is left over.' },
          { label: 'Yes, 5 + 5 + 5 pairs up evenly', feedback: 'Groups of 5 are not pairs of 2!' },
        ],
        correctIndex: 0,
        hints: [
          'Count by 2s up to 14.',
          'How many are left after making 7 pairs (14 kids)?',
        ],
      },
      {
        id: 'g2-groups-c3',
        type: 'scenario-choice',
        title: 'Which Sum Matches 4 Rows of 3?',
        prompt: 'Which repeated addition matches a garden with 4 rows and 3 flowers in each row?',
        options: [
          { label: '3 + 3 + 3 + 3', feedback: 'Yes! Four 3s added together equals 12 flowers.' },
          { label: '4 + 3', feedback: 'That only adds 1 row of 4 and 1 row of 3!' },
          { label: '4 + 4 + 4 + 4', feedback: 'That would be 4 rows of 4, which is 16.' },
          { label: '3 + 3', feedback: 'That is only 2 rows of 3.' },
        ],
        correctIndex: 0,
        hints: [
          'Count how many rows there are (4) and how many flowers sit in each (3).',
          'Add the number 3 four times.',
        ],
      },
    ],
    mapCoord: { col: 3, row: 1 },
  },
  {
    id: 'g2-data-pictographs',
    title: 'Picture & Bar Graphs',
    shortTitle: 'Data & Graphs',
    gradeLabel: 'Grades 1–2',
    gradeOrder: 3,
    realmId: 'dawn-meadow',
    stageId: 'early-explorers',
    strand: 'data-probability',
    tagline: 'Organize messy observations into aligned bars so questions answer at a glance!',
    realWorldHook: 'Voting on class pets, tracking sunny vs. rainy days, and tallying fruit snacks.',
    prerequisites: ['k-counting', 'g1-addition-subtraction'],
    crossLinks: [
      {
        targetId: 'g6-statistics-spread',
        label: 'Charts Grow Into Center & Spread',
        explanation: 'Counting category bars leads into dot plots, histograms, medians, and averages.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Classroom Pet Vote',
        realLifeSetting: 'School Survey',
        summaryByDepth: {
          story:
            'Everyone puts one sticker above their favorite pet: Turtle, Puppy, or Bunny. The tallest stack wins instantly!',
          visual:
            'Pictographs and bar graphs align equal-sized icons along a shared baseline so category totals compare visually and numerically.',
          formal:
            'Categorical frequency distributions map discrete classes $C_i$ to counts $f_i \\in \\mathbb{N}_0$, supporting difference queries $|f_i - f_j|$.',
        },
        steps: [
          {
            heading: 'Check the Key First!',
            body: 'Sometimes 1 star icon stands for 1 vote, and sometimes 1 star stands for 2 votes! Always read the legend.',
            visualHint: 'Never assume an icon means 1 before checking the bottom key.',
          },
          {
            heading: 'Find "How Many More?"',
            body: 'Compare two bars by subtracting the shorter bar from the taller bar.',
            mathTex: '8 - 5 = 3\\text{ more votes}',
            visualHint: 'Count the extra squares sticking up above the shorter column.',
          },
        ],
        misconception: {
          myth: 'In a pictograph, every picture always equals 1.',
          truth: 'Always inspect the Key! If 1 picture = 2 kids, then 3 pictures mean 6 kids.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Same-Sized Squares Line Up Fairly',
        realLifeSetting: 'Tower Blocks',
        summaryByDepth: {
          story:
            'If one friend draws giant smiley faces and another draws tiny ones, a short stack might trick you! Keep every block the exact same height.',
          visual:
            'Equal unit spacing along a vertical axis prevents visual distortion and enables immediate comparisons.',
          formal:
            'Proportional bar heights ($h_i \\propto f_i$) preserve truthful ratio perception.',
        },
        steps: [
          {
            heading: 'Baseline Zero',
            body: 'Every bar starts flat on the ground at 0 so heights are fair.',
            visualHint: 'Standing on tiptoes makes you look taller—graphs start flat-footed at 0!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Survey Query Formulas',
        realLifeSetting: 'Data Notebook',
        summaryByDepth: {
          story:
            'A graph lets you answer three kinds of questions: Who won? How many altogether? How many more?',
          visual:
            'Totals sum all bars; comparisons subtract one bar from another.',
          formal:
            'Total sample size $N = \\sum_i f_i$, mode $= \\arg\\max_i f_i$, and pairwise gap $= f_a - f_b$.',
        },
        keyFormulaTex: '\\text{Total} = \\sum f_i, \\qquad \\text{More} = f_{\\text{tall}} - f_{\\text{short}}',
        symbolGuide: [
          { symbol: 'f_i', meaning: 'Frequency (how many items in category i)' },
          { symbol: 'N', meaning: 'Total votes collected across all categories' },
        ],
        steps: [
          {
            heading: 'Sum All Categories for Total',
            body: 'Add every bar’s count to find how many people answered the survey.',
            mathTex: '6 + 4 + 5 = 15\\text{ people}',
            visualHint: 'Count every block across all columns.',
          },
        ],
      },
    ],
    labType: 'data-probability',
    labVariant: 'pictograph',
    labIntro:
      'Collect votes for Meadow Wildlife! Tap animals to add icons, toggle Key Scale (×1 vs ×2), and watch bar heights and difference comparisons update live.',
    discoveryQuests: [
      {
        id: 'g2-data-q1',
        prompt: 'Collect at least 12 total votes across the wildlife categories.',
        hint: 'Click +1 under Fox, Owl, Turtle, or Deer until Total ≥ 12.',
        xpReward: 45,
      },
      {
        id: 'g2-data-q2',
        prompt: 'Toggle the Pictograph Key to "1 icon = 2 votes" and observe how the icon count halves while the total stays exact!',
        hint: 'Click the "Scale: 2 votes/icon" toggle button.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g2-data-c1',
        type: 'numeric-input',
        title: 'Double-Scale Pictograph',
        prompt:
          'In a fruit pictograph where EACH apple icon stands for 2 students, the "Honeycrisp" row shows 4 apple icons. How many students chose Honeycrisp?',
        mathTex: '4 \\times 2 = ?',
        answer: 8,
        unit: 'students',
        hints: [
          'Each icon is worth 2 students, not 1.',
          'Count by 2s four times: 2, 4, 6...',
        ],
        explanation: '4 icons × 2 students per icon = 8 students.',
      },
      {
        id: 'g2-data-c2',
        type: 'numeric-input',
        title: 'How Many More?',
        prompt:
          'A bar graph shows 11 kids picked Soccer and 7 kids picked Swimming. How many MORE kids picked Soccer than Swimming?',
        answer: 4,
        unit: 'kids',
        hints: [
          '"How many more" asks for the difference between the two bars.',
          'Subtract 11 - 7.',
        ],
        explanation: '11 - 7 = 4 more kids picked Soccer.',
      },
      {
        id: 'g2-data-c3',
        type: 'scenario-choice',
        title: 'Total Survey Size',
        prompt:
          'A pet chart shows Dogs: 6, Cats: 5, Fish: 3. How many kids voted in total?',
        options: [
          { label: '14 kids', feedback: 'Great! 6 + 5 = 11, and 11 + 3 = 14 total votes.' },
          { label: '6 kids', feedback: '6 is just the Dogs bar—add all three categories together!' },
          { label: '11 kids', feedback: 'Don’t forget the 3 kids who voted for Fish!' },
          { label: '3 kids', feedback: '3 is the fewest votes (Fish), not the total.' },
        ],
        correctIndex: 0,
        hints: [
          'Add all three category bars together.',
          '6 + 5 + 3 = ?',
        ],
      },
    ],
    mapCoord: { col: 2, row: 3 },
  },
];
