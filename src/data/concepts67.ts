import { ConceptNode } from '../types/curriculum';

export const CONCEPTS_67: ConceptNode[] = [
  {
    id: 'g6-ratios-rates',
    title: 'Ratios & Unit Rates',
    shortTitle: 'Ratios & Rates',
    gradeLabel: 'Grade 6',
    gradeOrder: 8,
    realmId: 'clockwork-harbor',
    stageId: 'pattern-navigators',
    strand: 'number-operations',
    tagline: 'Ratios lock two quantities in multiplicative harmony—scale both together to stay true!',
    realWorldHook: 'Mixing exact paint colors, comparing grocery price-per-ounce, and gear speeds.',
    prerequisites: ['g4-equivalent-fractions', 'g5-fraction-ops'],
    crossLinks: [
      {
        targetId: 'g8-slope-linear',
        label: 'Unit Rate Becomes Slope (m)',
        explanation: 'Miles per hour ($y/x$) turns directly into the steepness of a straight line!',
      },
      {
        targetId: 'g10-trig-right-triangle',
        label: 'Trig Functions Are Right-Triangle Ratios',
        explanation: 'Sine, cosine, and tangent are simply invariant side-length ratios of similar right triangles!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Harbor Paint Mixer',
        realLifeSetting: 'Shipyard Paint Vat',
        summaryByDepth: {
          story:
            'To brew Clockwork Teal paint, mix 2 scoops of Cyan with 3 scoops of Amber. Double both to 4 Cyan + 6 Amber—bigger batch, exact same color!',
          visual:
            'A ratio $a : b$ preserves multiplicative balance across scaling ($ka : kb$); a unit rate divides to find "how much per 1" ($a/b$).',
          formal:
            'A ratio defines an equivalence class of ordered pairs $(a,b) \\sim (ka, kb)$ for $k \\in \\mathbb{R}^+$; unit rate maps $(a,b) \\mapsto a/b$.',
        },
        steps: [
          {
            heading: 'Multiply, Never Just Add!',
            body: 'Adding +1 scoop to both 2:3 turns it into 3:4—changing the shade! Always multiply or divide both parts by the same factor.',
            mathTex: '2:3 = 4:6 = 6:9',
            visualHint: 'Imagine scaling a photo—stretch width AND height by ×2 so nobody looks squished.',
          },
          {
            heading: 'Find the Unit Rate ("Per 1")',
            body: 'If 3 smoothies cost $12, divide by 3 to get $4 per 1 smoothie—now compare fairly against 5 smoothies for $18 ($3.60 each)!',
            mathTex: '\\frac{\\$18}{5\\text{ drinks}} = \\$3.60/\\text{drink}',
            visualHint: 'Divide down to "for 1" to compare any two deals apples-to-apples.',
          },
        ],
        misconception: {
          myth: 'Adding 2 to both numbers of a ratio (e.g., 2:3 → 4:5) keeps the same ratio.',
          truth: 'Adding shifts the balance! Only scaling by multiplication/division preserves color, taste, and speed.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Double Number Lines & Tape Diagrams',
        realLifeSetting: 'Gear Train',
        summaryByDepth: {
          story:
            'Two parallel number lines tick in lockstep: top ticks 2, 4, 6 Cyan while bottom ticks 3, 6, 9 Amber!',
          visual:
            'Double number lines align proportional pairs vertically so intermediate values interpolate effortlessly.',
          formal:
            'Parallel proportional scales visualize the linear map $x \\mapsto (b/a)x$.',
        },
        steps: [
          {
            heading: 'Half-Steps Work Too',
            body: 'Halfway between 0 and 2:3 sits 1 : 1.5—that’s the unit rate!',
            mathTex: '2:3 \\implies 1 : 1.5',
            visualHint: 'Fold the double number line in half!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Part-to-Part vs. Part-to-Whole',
        realLifeSetting: 'Chemistry Lab',
        summaryByDepth: {
          story:
            'In 2 Cyan + 3 Amber, the part-to-part ratio is 2:3, while Cyan’s fraction of the WHOLE vat is 2 out of (2+3) = 2/5!',
          visual:
            'Distinguish $a:b$ (part-to-part) from $\\frac{a}{a+b}$ (part-to-whole) to avoid classic mixture mistakes.',
          formal:
            'Part-to-part $a:b$ induces part-to-whole proportions $\\frac{a}{a+b}$ and $\\frac{b}{a+b}$ summing to $1$.',
        },
        keyFormulaTex: '\\text{Unit Rate} = \\frac{a}{b}, \\qquad a:b \\iff (k a):(k b)',
        symbolGuide: [
          { symbol: 'a:b', meaning: 'Ratio comparing quantity a to quantity b' },
          { symbol: 'k', meaning: 'Common scale multiplier applied to both sides' },
        ],
        steps: [
          {
            heading: 'Scale Up to a Target Total',
            body: 'If 2:3 = 5 total parts and you need 20 total scoops, scale everything by 20 ÷ 5 = 4 → 8 Cyan & 12 Amber!',
            mathTex: '4 \\times (2:3) = 8:12',
            visualHint: 'Sum the base recipe parts first, then find how many batches fit!',
          },
        ],
      },
    ],
    labType: 'ratio-scale',
    labVariant: 'paint-ratios',
    labIntro:
      'Mix glowing Cyan and Amber paint inside the Harbor Vat! Watch the real blended color stay locked when you scale batches by ×2 or ×3, and test Unit Rate deals.',
    discoveryQuests: [
      {
        id: 'g6-ratio-q1',
        prompt: 'Mix an exact 2:3 ratio (e.g., 4 Cyan and 6 Amber) to hit the target Harbor Teal shade!',
        hint: 'Click +Cyan and +Amber until Cyan = 4, Amber = 6 (or 2 and 3).',
        xpReward: 50,
      },
      {
        id: 'g6-ratio-q2',
        prompt: 'Press the "Scale Batch ×2" button to verify the simplified ratio and paint hue remain identical!',
        hint: 'Click "Scale ×2" once you have at least 1 scoop of each paint.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g6-ratio-c1',
        type: 'scenario-choice',
        title: 'Best Smoothie Deal',
        prompt:
          'Stand A sells 4 smoothies for $14. Stand B sells 6 smoothies for $18. Which stand has the lower unit price per smoothie?',
        options: [
          { label: 'Stand B ($3.00 per smoothie vs. $3.50 at Stand A)', feedback: 'Nice! $18 ÷ 6 = $3.00/drink beats $14 ÷ 4 = $3.50/drink.' },
          { label: 'Stand A because $14 is less total money', feedback: 'Total price isn’t fair when you get fewer smoothies! Compute price per 1 smoothie.' },
          { label: 'Both cost the exact same per smoothie', feedback: 'Check the unit rates: 14÷4 = 3.50, while 18÷6 = 3.00.' },
          { label: 'Stand B costs $12 per smoothie', feedback: 'Careful—divide dollars BY smoothies ($18 ÷ 6), not 18 - 6!' },
        ],
        correctIndex: 0,
        hints: [
          'Find the cost of 1 smoothie at each stand by dividing total cost by count.',
          'Compare $14 ÷ 4 vs. $18 ÷ 6.',
        ],
      },
      {
        id: 'g6-ratio-c2',
        type: 'numeric-input',
        title: 'Scale the Paint Batch',
        prompt:
          'A recipe uses 3 cups of blue paint and 5 cups of yellow paint. If you use 15 cups of yellow paint, how many cups of blue paint keep the exact same color?',
        mathTex: '3 : 5 = ? : 15',
        answer: 9,
        unit: 'cups',
        misconceptions: [
          {
            value: 13,
            kind: 'additive-scaling',
            feedback:
              'Additive-scaling trap! Yellow increased by +10 cups (from 5 to 15), so adding +10 to 3 gives 13, which changes the ratio to 13:15 instead of 3:5. Multiply both terms of 3:5 by the same factor (15 ÷ 5 = 3) to keep the exact same shade.',
          },
          {
            value: 25,
            kind: 'inverted-ratio',
            feedback:
              'Check which paint is given: 15 cups is yellow (the 5-part side), not blue. Scale 5 → 15 by ×3, then multiply 3 cups of blue by 3.',
          },
        ],
        wrongFeedback:
          'Not quite! Equivalent ratios multiply both terms by the same factor—not by adding a fixed amount. Find the scale factor from 5 cups to 15 cups (×3) and multiply 3 cups of blue by that same factor.',
        hints: [
          'How did 5 yellow scale up to 15 yellow? (× 3)',
          'Multiply 3 blue by that same scale factor of 3!',
        ],
        explanation: '5 × 3 = 15 cups of yellow paint, so multiplying both terms of 3:5 by 3 gives 3 × 3 = 9 cups of blue paint.',
      },
      {
        id: 'g6-ratio-c3',
        type: 'interactive-target',
        title: 'Match the 2:3 Blend',
        prompt: 'You poured 6 scoops of Amber. Set Cyan scoops so the ratio Cyan : Amber equals 2 : 3!',
        sliderLabel: 'Cyan Scoops',
        unit: 'scoops',
        min: 1,
        max: 12,
        step: 1,
        initial: 1,
        target: 4,
        tolerance: 0,
        visualMode: 'ratio-mixer',
        visualContext: {
          amber: 6,
          secondAmount: 6,
          firstLabel: 'Cyan',
          secondLabel: 'Amber',
          targetRatio: '2 : 3',
        },
        misconceptions: [
          {
            value: 5,
            kind: 'additive-scaling',
            feedback:
              'Additive-scaling trap! Amber increased by +3 scoops (from 3 to 6), so adding +3 to 2 gives 5 scoops (a 5:6 blend, not 2:3). Multiply both terms of 2:3 by the same factor (6 ÷ 3 = 2) instead of adding.',
          },
        ],
        wrongFeedback:
          'Not quite! Avoid adding the same amount to both colors. Multiply both terms of 2:3 by the same scale factor (6 ÷ 3 = 2) to match 6 scoops of Amber.',
        hints: [
          '3 Amber scaled up to 6 Amber (× 2).',
          'Double the 2 Cyan scoops!',
        ],
        explanation: '2:3 scaled by ×2 is 4:6, giving 4 scoops of Cyan.',
      },
    ],
    transferChallenges: [
      {
        id: 'g6-ratio-transfer-1',
        type: 'numeric-input',
        title: 'Fresh Transfer: Berry Syrup Fizz',
        prompt:
          'A berry fizz recipe mixes 4 tablespoons of berry syrup with 7 tablespoons of sparkling water. If you pour 21 tablespoons of sparkling water, how many tablespoons of berry syrup keep the exact same flavor ratio?',
        mathTex: '4 : 7 = ? : 21',
        answer: 12,
        unit: 'tablespoons',
        misconceptions: [
          {
            value: 18,
            kind: 'additive-scaling',
            feedback:
              'Additive-scaling trap! Sparkling water increased by +14 tablespoons (from 7 to 21), so adding +14 to 4 gives 18 (18:21 ≠ 4:7). Multiply both terms of 4:7 by the same factor (21 ÷ 7 = 3) instead of adding.',
          },
          {
            value: 28,
            kind: 'other',
            feedback:
              'Check your multiplier: 7 × 3 = 21 (not ×7). Multiply both terms of 4:7 by 3.',
          },
        ],
        wrongFeedback:
          'Not quite! Do not add the same difference to both ingredients. Find the factor that multiplies 7 tablespoons up to 21 tablespoons (×3), then multiply 4 tablespoons of berry syrup by that same factor.',
        hints: [
          'Find the multiplier from 7 tablespoons to 21 tablespoons (21 ÷ 7 = 3).',
          'Multiply 4 tablespoons of berry syrup by 3.',
        ],
        explanation:
          '7 × 3 = 21 tablespoons of sparkling water, so multiplying both terms of 4:7 by 3 gives 4 × 3 = 12 tablespoons of berry syrup.',
      },
      {
        id: 'g6-ratio-transfer-2',
        type: 'interactive-target',
        title: 'Fresh Transfer: Match the 3:4 Citrus Punch',
        prompt:
          'You poured 12 ounces of mango nectar into a pitcher. Set the lime juice ounces so the ratio Lime : Mango equals 3 : 4!',
        sliderLabel: 'Lime Juice',
        unit: 'oz',
        min: 1,
        max: 16,
        step: 1,
        initial: 1,
        target: 9,
        tolerance: 0,
        visualMode: 'ratio-mixer',
        visualContext: {
          amber: 12,
          secondAmount: 12,
          firstLabel: 'Lime',
          secondLabel: 'Mango',
          firstColorRgb: '132,204,22',
          secondColorRgb: '251,146,60',
          targetRatio: '3 : 4',
        },
        misconceptions: [
          {
            value: 11,
            kind: 'additive-scaling',
            feedback:
              'Additive-scaling trap! Mango nectar rose by +8 oz (from 4 to 12), so adding +8 to 3 gives 11 oz (11:12 ≠ 3:4). Multiply both terms of 3:4 by the same scale factor (12 ÷ 4 = 3) instead of adding.',
          },
        ],
        wrongFeedback:
          'Not quite! Equivalent ratios scale by multiplication, not addition. Find the scale factor from 4 oz to 12 oz (×3), then multiply 3 oz of lime juice by that same factor.',
        hints: [
          '4 oz of mango scaled up to 12 oz (× 3).',
          'Multiply 3 oz of lime juice by 3.',
        ],
        explanation:
          '4 × 3 = 12 oz of mango nectar, so multiplying both terms of 3:4 by 3 gives 3 × 3 = 9 oz of lime juice.',
      },
      {
        id: 'g6-ratio-transfer-3',
        type: 'numeric-input',
        title: 'Fresh Transfer: Trail Mix Batch',
        prompt:
          'A trail mix recipe pairs 5 scoops of oats with 2 scoops of almonds. If you use 10 scoops of almonds, how many scoops of oats preserve the 5:2 ratio?',
        mathTex: '5 : 2 = ? : 10',
        answer: 25,
        unit: 'scoops',
        misconceptions: [
          {
            value: 13,
            kind: 'additive-scaling',
            feedback:
              'Additive-scaling trap! Almonds increased by +8 scoops (from 2 to 10), so adding +8 to 5 gives 13 (13:10 ≠ 5:2). Multiply both terms of 5:2 by the same scale factor (10 ÷ 2 = 5) instead of adding.',
          },
        ],
        wrongFeedback:
          'Not quite! Scale both terms of 5:2 by the same multiplier (10 ÷ 2 = 5) rather than adding +8 to both sides.',
        hints: [
          'Find the multiplier from 2 scoops to 10 scoops (10 ÷ 2 = 5).',
          'Multiply 5 scoops of oats by 5.',
        ],
        explanation:
          '2 × 5 = 10 scoops of almonds, so multiplying both terms of 5:2 by 5 gives 5 × 5 = 25 scoops of oats.',
      },
    ],
    mapCoord: { col: 8, row: 0 },
  },
  {
    id: 'g6-integers-negatives',
    title: 'Integers & Opposites',
    shortTitle: 'Integers',
    gradeLabel: 'Grade 6',
    gradeOrder: 8,
    realmId: 'clockwork-harbor',
    stageId: 'pattern-navigators',
    strand: 'number-operations',
    tagline: 'Negative numbers extend the world symmetrically below sea level and below zero!',
    realWorldHook: 'Submarine depths (-40 m), winter temperatures (-12°C), and bank balances.',
    prerequisites: ['g1-addition-subtraction', 'g5-decimals-place'],
    crossLinks: [
      {
        targetId: 'g7-linear-equations',
        label: 'Zero Pairs Power Equation Solving',
        explanation: 'Canceling $+3$ with $-3$ is literally creating zero pairs on a balance scale!',
      },
      {
        targetId: 'g8-transformations',
        label: 'Negatives Unlock All 4 Coordinate Quadrants',
        explanation: 'Reflecting across the x- or y-axis flips $(x,y)$ signs into $(-x,y)$ or $(x,-y)$.',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Harbor Submarine & Balloon',
        realLifeSetting: 'Clockwork Harbor Sea Level',
        summaryByDepth: {
          story:
            'Sea level is 0! A hot-air balloon at +30 m is above water; a submarine at -30 m is 30 m underwater. Both are the EXACT same distance from 0 (absolute value = 30)!',
          visual:
            'Negative numbers mirror positive numbers across 0; $|x|$ measures unsigned distance from 0.',
          formal:
            'The integers $\\mathbb{Z} = \\{\\dots,-2,-1,0,1,2,\\dots\\}$ extend $\\mathbb{N}_0$ with additive inverses $-a$ satisfying $a + (-a) = 0$.',
        },
        steps: [
          {
            heading: 'Compare Temperatures Carefully',
            body: 'Which is colder: -15°C or -4°C? -15°C is farther below zero, so -15 < -4!',
            mathTex: '-15 < -4',
            visualHint: 'Higher up on a vertical thermometer is always warmer/greater!',
          },
          {
            heading: 'Zero Pairs Annihilate',
            body: 'One +1 orb and one -1 orb cancel into nothing (0)! That makes adding 5 + (-3) easy: 3 pairs cancel, leaving +2!',
            mathTex: '(+1) + (-1) = 0',
            visualHint: 'A $1 deposit + a $1 charge leaves $0 change!',
          },
        ],
        misconception: {
          myth: '-12 is greater than -5 because 12 > 5.',
          truth: 'Below zero works in mirror reverse! Owing $12 leaves you poorer than owing $5, so -12 < -5.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Subtracting a Negative = Lifting Off Weights!',
        realLifeSetting: 'Hot-Air Balloon Basket',
        summaryByDepth: {
          story:
            'Imagine sandbags pull a balloon down (-1) and helium puffs lift it up (+1). What happens if you DROP 3 heavy sandbags overboard? Subtracting -3 makes the balloon RISE +3!',
          visual:
            'Subtracting a negative reverses direction twice, making $a - (-b) = a + b$.',
          formal:
            'Additive inverse uniqueness yields $a - (-b) = a + (-(-b)) = a + b$.',
        },
        steps: [
          {
            heading: 'See It on the Sea Gauge',
            body: 'Going from -4 m depth up to +3 m altitude spans a vertical climb of 3 - (-4) = 7 meters!',
            mathTex: '3 - (-4) = 3 + 4 = 7',
            visualHint: '4 m up to sea level, PLUS 3 m above sea level = 7 m total!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Absolute Value & Distance',
        realLifeSetting: 'Radar Depth Finder',
        summaryByDepth: {
          story:
            'Absolute value $|x|$ just asks "How far is $x$ from 0?" Distance is never negative!',
          visual:
            '$|-8| = 8$ and $|+8| = 8$ because both sit 8 steps from 0.',
          formal:
            '$|x| = x$ if $x \\ge 0$ and $-x$ if $x < 0$, inducing metric distance $d(a,b) = |a - b|$.',
        },
        keyFormulaTex: '|-a| = |a| = a \\quad (a \\ge 0), \\qquad a - (-b) = a + b',
        symbolGuide: [
          { symbol: '|x|', meaning: 'Absolute value — unsigned distance from 0' },
          { symbol: '-a', meaning: 'Opposite (additive inverse) of a across 0' },
        ],
        steps: [
          {
            heading: 'Distance Between Two Depths',
            body: 'Distance between -12 and +5 is |5 - (-12)| = 17 units.',
            mathTex: '|5 - (-12)| = 17',
            visualHint: 'Count steps from -12 up to 0 (12 steps) + 0 up to 5 (5 steps).',
          },
        ],
      },
    ],
    labType: 'number-line-balance',
    labVariant: 'integers-sub',
    labIntro:
      'Pilot the Harbor Submarine above and below Sea Level (0 m), and combine +1 Helium & -1 Sandbag Zero Pairs to master integer addition and subtraction!',
    discoveryQuests: [
      {
        id: 'g6-int-q1',
        prompt: 'Dive the submarine below -5 meters and bring it back up by subtracting negative sandbags!',
        hint: 'Set Depth below -5, then click "Drop Sandbag (- -2)" to see depth rise by +2.',
        xpReward: 50,
      },
      {
        id: 'g6-int-q2',
        prompt: 'Create a Zero Pair (+1 and -1) in the Token Tray and watch them cancel out!',
        hint: 'Add both a +1 token and a -1 token, then click "Cancel Zero Pairs".',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g6-int-c1',
        type: 'scenario-choice',
        title: 'Polar Expedition Coldest Night',
        prompt:
          'Four weather stations record: -8°C, -14°C, -2°C, and +1°C. Which temperature is the COLDEST (lowest)?',
        options: [
          { label: '-14°C', feedback: 'Correct! -14 is farthest below zero on the thermometer.' },
          { label: '-2°C', feedback: '-2°C is just barely below freezing—much warmer than -14°C!' },
          { label: '-8°C', feedback: '-14°C drops even farther below zero than -8°C.' },
          { label: '+1°C', feedback: '+1°C is the warmest (above freezing)!' },
        ],
        correctIndex: 0,
        hints: [
          'Picture a vertical thermometer where 0 is freezing.',
          'Which number sits lowest down below 0?',
        ],
      },
      {
        id: 'g6-int-c2',
        type: 'numeric-input',
        title: 'Submarine to Seagull',
        prompt:
          'A submarine hovers at -18 meters (below sea level), and a seagull flies directly above at +7 meters. How many meters apart are they?',
        mathTex: '7 - (-18) = ?',
        answer: 25,
        unit: 'm',
        hints: [
          'Climb 18 meters from the sub up to sea level (0), then climb 7 more meters to the seagull.',
          '18 + 7 = ?',
        ],
        explanation: '7 - (-18) = 7 + 18 = 25 meters apart.',
      },
      {
        id: 'g6-int-c3',
        type: 'numeric-input',
        title: 'Absolute Value Depth',
        prompt: 'Evaluate $|-12| + |5|$.',
        mathTex: '|-12| + |5| = ?',
        answer: 17,
        hints: [
          'Absolute value turns distance positive: |-12| = 12.',
          '12 + 5 = ?',
        ],
        explanation: '|-12| = 12 and |5| = 5, so 12 + 5 = 17.',
      },
    ],
    mapCoord: { col: 8, row: 1 },
  },
  {
    id: 'g6-expressions-variables',
    title: 'Variables & Algebraic Expressions',
    shortTitle: 'Expressions',
    gradeLabel: 'Grade 6',
    gradeOrder: 8,
    realmId: 'clockwork-harbor',
    stageId: 'pattern-navigators',
    strand: 'algebra-functions',
    tagline: 'A variable is a labeled cargo crate holding ANY number—so one rule handles all cases!',
    realWorldHook: 'Ticket pricing formulas ($12n + 5), shipping weights, and game XP formulas.',
    prerequisites: ['g4-multi-digit-ops', 'g5-fraction-ops'],
    crossLinks: [
      {
        targetId: 'g7-linear-equations',
        label: 'Setting an Expression Equal Makes an Equation',
        explanation: '$2x + 3$ is an expression; $2x + 3 = 11$ locks $x$ down to solve!',
      },
      {
        targetId: 'g9-polynomials-factoring',
        label: 'Combining Like Terms Scales Up to Polynomials',
        explanation: 'Grouping $3x + 2x = 5x$ prepares you for $3x^2 + 2x^2 = 5x^2$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Mystery Cargo Crates',
        realLifeSetting: 'Harbor Warehouse',
        summaryByDepth: {
          story:
            'Every crate labeled $x$ holds the exact same secret number of gold coins! If you have 2 crates plus 3 loose coins ($2x + 3$), and each crate holds 5 coins, you hold 2(5) + 3 = 13 coins!',
          visual:
            'Variables represent unknown or changing quantities; like terms ($3x$ and $2x$) combine because they count the exact same crate size.',
          formal:
            'Algebraic expressions are formal polynomials over $\\mathbb{R}[x]$ governed by ring axioms (associativity, commutativity, distributivity).',
        },
        steps: [
          {
            heading: 'Multiply Before Adding (Order of Ops)',
            body: 'In $2x + 3$, multiply 2 crates first, then add 3 loose coins—never add $x + 3$ first!',
            mathTex: '2(5) + 3 = 10 + 3 = 13',
            visualHint: 'GEMDAS: Grouping → Exponents → Multiply/Divide → Add/Subtract.',
          },
          {
            heading: 'Only Combine Like Crates!',
            body: '3 crates + 2 crates = 5 crates ($3x + 2x = 5x$), whereas $3x + 2$ cannot merge into $5x$ because 2 is loose coins, not crates!',
            mathTex: '3x + 2 + 2x = 5x + 2',
            visualHint: 'Don’t glue loose apples onto crates of oranges!',
          },
        ],
        misconception: {
          myth: '3x + 4 simplifies to 7x.',
          truth: '3x means 3 mystery crates and 4 means 4 single coins—you cannot merge them unless you know what is inside x!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Packing & Unpacking Gift Boxes',
        realLifeSetting: 'Packaging Line',
        summaryByDepth: {
          story:
            '3 identical gift boxes each hold $(x + 2)$ treats! Unpack all 3 boxes and you get 3 $x$-crates AND 3×2 = 6 loose treats: $3(x + 2) = 3x + 6$!',
          visual:
            'The Distributive Property distributes the outer multiplier across EVERY item inside the parentheses.',
          formal:
            '$a(b + c) = ab + ac$ extends arithmetic area boxes directly to symbolic expressions.',
        },
        steps: [
          {
            heading: 'Check the Second Term!',
            body: 'In $4(x + 5)$, multiply 4 by $x$ AND 4 by 5 to get $4x + 20$.',
            mathTex: '4(x + 5) = 4x + 20',
            visualHint: 'Every single guest inside the parentheses gets multiplied by 4!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Translating Stories Into Algebra',
        realLifeSetting: 'Code & Formulas',
        summaryByDepth: {
          story:
            'Word clues map straight into math symbols: "5 more than twice a number" becomes $2n + 5$.',
          visual:
            'Recognizing coefficients, constants, and parentheses prevents order-of-operations bugs.',
          formal:
            'Symbolic expressions act as functions $E: \\mathbb{R} \\to \\mathbb{R}$ evaluated by substitution $x \\leftarrow v$.',
        },
        keyFormulaTex: 'a(x + b) = ax + ab',
        symbolGuide: [
          { symbol: 'x', meaning: 'Variable — letter standing for a number or crate' },
          { symbol: '2x', meaning: 'Coefficient 2 times variable x (2 crates)' },
        ],
        steps: [
          {
            heading: 'Watch "Less Than" Order!',
            body: '"4 less than x" means start with $x$ and subtract 4: $x - 4$ (NOT $4 - x$!).',
            mathTex: '\\text{"4 less than } x\\text{"} = x - 4',
            visualHint: 'What is 4 less than 10? 10 - 4 = 6!',
          },
        ],
      },
    ],
    labType: 'algebra-balance',
    labVariant: 'expressions',
    labIntro:
      'Load Mystery Cargo Crates ($x$) into the Harbor Expression Machine! Slide the secret value inside $x$ and toggle Equivalent Expressions to see them match for every $x$!',
    discoveryQuests: [
      {
        id: 'g6-expr-q1',
        prompt: 'Test $2(x + 3)$ vs. $2x + 6$ at two different values of $x$ to prove they always produce identical totals!',
        hint: 'Select "2(x + 3) vs 2x + 6" and drag the x slider to two different numbers.',
        xpReward: 50,
      },
      {
        id: 'g6-expr-q2',
        prompt: 'Evaluate an expression when $x = 6$ and inspect the unpacked crate count.',
        hint: 'Slide x = 6 and watch the glowing orbs unpack.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g6-expr-c1',
        type: 'numeric-input',
        title: 'Concert Ticket Formula',
        prompt:
          'Concert tickets cost $15 each plus a $4 booking fee, modeled by $15n + 4$. What is the total cost (in $) for $n = 3$ tickets?',
        mathTex: '15(3) + 4 = ?',
        answer: 49,
        unit: '$',
        hints: [
          'Replace n with 3 and multiply 15 × 3 first.',
          '45 + 4 = ?',
        ],
        explanation: '15(3) + 4 = 45 + 4 = $49.',
      },
      {
        id: 'g6-expr-c2',
        type: 'scenario-choice',
        title: 'Unpack 3 Gift Boxes',
        prompt: 'Which expression is ALWAYS equivalent to $3(2x + 4)$?',
        options: [
          { label: '6x + 12', feedback: 'Yes! Both 2x and 4 inside the box get multiplied by 3!' },
          { label: '6x + 4', feedback: 'Careful—you forgot to multiply the 4 by 3 as well!' },
          { label: '5x + 7', feedback: 'Distributing multiplies, rather than adding 3.' },
          { label: '18x', feedback: 'You cannot merge 6x and 12 into 18x—they aren’t like terms!' },
        ],
        correctIndex: 0,
        hints: [
          'Distribute the 3 to BOTH terms inside the parentheses.',
          '3 × 2x = 6x, and 3 × 4 = ?',
        ],
      },
      {
        id: 'g6-expr-c3',
        type: 'scenario-choice',
        title: 'Combine Like Terms',
        prompt: 'Simplify $5x + 7 + 2x - 3$ by combining crates with crates and coins with coins:',
        options: [
          { label: '7x + 4', feedback: 'Clean! (5x + 2x) = 7x and (7 - 3) = 4.' },
          { label: '11x', feedback: 'Only 5x and 2x are x-terms; 7 and -3 are constants!' },
          { label: '7x + 10', feedback: 'Watch the minus sign before 3: 7 - 3 = 4, not 10.' },
          { label: '3x + 4', feedback: '5x + 2x adds to 7x.' },
        ],
        correctIndex: 0,
        hints: [
          'Group the x terms: 5x + 2x.',
          'Group the plain numbers: 7 - 3.',
        ],
      },
    ],
    mapCoord: { col: 8, row: 2 },
  },
  {
    id: 'g6-statistics-spread',
    title: 'Mean, Median & Spread',
    shortTitle: 'Center & Spread',
    gradeLabel: 'Grade 6',
    gradeOrder: 8,
    realmId: 'clockwork-harbor',
    stageId: 'pattern-navigators',
    strand: 'data-probability',
    tagline: 'Mean is the physical balance point; Median is the middle pebble resistant to outliers!',
    realWorldHook: 'Home prices with one billionaire mansion, test scores, and athlete averages.',
    prerequisites: ['g2-data-pictographs', 'g5-decimals-place'],
    crossLinks: [
      {
        targetId: 'g7-linear-equations',
        label: 'Mean Is a Balance Fulcrum',
        explanation: 'Just like solving an equation, the Mean sits where left deviations balance right deviations to zero!',
      },
      {
        targetId: 'g12-probability-normal',
        label: 'Mean & Spread Shape the Bell Curve',
        explanation: 'Normal distributions are completely defined by their Mean $\\mu$ and Standard Deviation $\\sigma$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Leveling Cookie Stacks vs. Lineup',
        realLifeSetting: 'Harbor Canteen',
        summaryByDepth: {
          story:
            'Five kids bring 2, 3, 3, 4, and 8 cookies. Share them evenly into 5 equal stacks → Mean = 4! Line them up shortest to tallest and pick the middle kid → Median = 3!',
          visual:
            'Mean (fair-share average / balance fulcrum) reacts strongly to extreme outliers; Median (middle value) stays steady.',
          formal:
            'Sample mean $\\bar{x} = \\frac{1}{n}\\sum x_i$ minimizes squared residuals $\\sum(x_i - c)^2$; median minimizes absolute residuals $\\sum|x_i - c|$.',
        },
        steps: [
          {
            heading: 'Why Outliers Pull the Mean',
            body: 'If one billionaire walks into a coffee shop, the MEAN income shoots through the roof—while the MEDIAN income barely nudges!',
            visualHint: 'A heavy boulder at the far end of a seesaw forces the balance triangle to chase it!',
          },
          {
            heading: 'Measure Spread With Range & IQR',
            body: 'Two teams can both average 70 points: Team A scores (68, 70, 72) while Team B scores (20, 70, 120)! Spread tells consistency.',
            mathTex: '\\text{Range} = \\max - \\min',
            visualHint: 'Center tells typical score; Spread tells how wild the swings are.',
          },
        ],
        misconception: {
          myth: 'To find the median, just pick the middle number in whatever order the list was written.',
          truth: 'You MUST sort the numbers from smallest to largest first before picking the middle!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'The Seesaw Fulcrum',
        realLifeSetting: 'Balance Beam',
        summaryByDepth: {
          story:
            'Place pebbles on a wooden beam. The brass triangle slides automatically to the exact MEAN where left torque equals right torque!',
          visual:
            'Physical balance illustrates why $\\sum (x_i - \\bar{x}) = 0$: total distance left of the mean equals total distance right.',
          formal:
            'First moment vanishing $\\sum_{i=1}^n (x_i - \\bar{x}) = 0$ defines the centroid of a 1D point mass distribution.',
        },
        steps: [
          {
            heading: 'Watch the Fulcrum Chase an Outlier',
            body: 'Drag just ONE pebble far to the right and watch the Mean triangle race after it while the Median barely flinches.',
            visualHint: 'Distance × Weight gives extreme values huge leverage!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Mean, Median & MAD Formulas',
        realLifeSetting: 'Telemetry Desk',
        summaryByDepth: {
          story:
            'Add them up and divide by how many for Mean; sort and pick center for Median.',
          visual:
            'With an even count of values, Median averages the two center values.',
          formal:
            'Mean $\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i$; Mean Absolute Deviation $\\text{MAD} = \\frac{1}{n}\\sum_{i=1}^n |x_i - \\bar{x}|$.',
        },
        keyFormulaTex: '\\bar{x} = \\frac{\\sum_{i=1}^n x_i}{n}, \\qquad \\text{MAD} = \\frac{1}{n}\\sum |x_i - \\bar{x}|',
        symbolGuide: [
          { symbol: '\\bar{x}', meaning: 'Sample Mean (fair-share balance point)' },
          { symbol: 'n', meaning: 'Number of data values' },
        ],
        steps: [
          {
            heading: 'Even Count Median',
            body: 'For sorted list (2, 4, 8, 10), halfway between 4 and 8 is (4 + 8)/2 = 6.',
            mathTex: '\\text{Med}(2,4,8,10) = \\frac{4+8}{2} = 6',
            visualHint: 'Average the two middle numbers when there is a tie for center.',
          },
        ],
      },
    ],
    labType: 'data-probability',
    labVariant: 'mean-median',
    labIntro:
      'Drag glowing pebbles along the Seesaw Beam! Watch the brass Mean fulcrum balance total distances while the Median marker tracks the true middle!',
    discoveryQuests: [
      {
        id: 'g6-stat-q1',
        prompt: 'Arrange the pebbles so the Mean and Median are equal (a symmetric distribution!).',
        hint: 'Space pebbles evenly around the center (e.g., 2, 4, 6, 8, 10) or click "Reset Symmetric".',
        xpReward: 50,
      },
      {
        id: 'g6-stat-q2',
        prompt: 'Create a strong right outlier so Mean is at least 1.5 units HIGHER than Median!',
        hint: 'Drag the rightmost pebble far to the right (e.g., to 15) while keeping others low.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g6-stat-c1',
        type: 'numeric-input',
        title: 'Fair-Share Mean',
        prompt:
          'Five friends scored 6, 8, 10, 7, and 9 on a mini-quiz. What is their MEAN score?',
        answer: 8,
        hints: [
          'First add all five scores: 6 + 8 + 10 + 7 + 9.',
          'Divide the sum (40) by 5.',
        ],
        explanation: '(6 + 8 + 10 + 7 + 9) / 5 = 40 / 5 = 8.',
      },
      {
        id: 'g6-stat-c2',
        type: 'numeric-input',
        title: 'Sort Before Median!',
        prompt: 'Find the MEDIAN of these daily temperatures: 18, 11, 25, 14, 16.',
        answer: 16,
        hints: [
          'First put them in order from least to greatest: 11, 14, ...',
          'Pick the exact middle number of the 5 sorted values!',
        ],
        explanation: 'Sorted: 11, 14, 16, 18, 25. The middle value is 16.',
      },
      {
        id: 'g6-stat-c3',
        type: 'scenario-choice',
        title: 'House Prices With a Castle',
        prompt:
          'On Maple Street, 4 cottages cost $200k each, and 1 giant castle costs $2,200k. Which measure best describes a TYPICAL house price on Maple Street?',
        options: [
          { label: 'The Median ($200k), because the castle outlier inflates the Mean to $600k', feedback: 'Exactly! Outliers pull the Mean wildly upward, while Median protects the typical center.' },
          { label: 'The Mean ($600k)', feedback: 'Not a single cottage on the street costs anywhere near $600k—the castle skews the Mean!' },
          { label: 'The Range ($2,000k)', feedback: 'Range measures spread (max - min), not a typical house price.' },
          { label: 'Neither—both give $600k', feedback: 'Sorting the prices (200, 200, 200, 200, 2200) gives Median = $200k!' },
        ],
        correctIndex: 0,
        hints: [
          'Compute both Mean and Median for [200, 200, 200, 200, 2200].',
          'Which number actually looks like most houses on the street?',
        ],
      },
    ],
    mapCoord: { col: 8, row: 3 },
  },
  {
    id: 'g7-proportional-percent',
    title: 'Proportional Relationships & Percents',
    shortTitle: 'Proportions & %',
    gradeLabel: 'Grade 7',
    gradeOrder: 9,
    realmId: 'clockwork-harbor',
    stageId: 'pattern-navigators',
    strand: 'algebra-functions',
    tagline: 'Proportional lines pass straight through (0, 0) with constant multiplier k—including percents!',
    realWorldHook: 'Store discounts (25% off), sales tax, tips, and map scales.',
    prerequisites: ['g6-ratios-rates', 'g5-decimals-place'],
    crossLinks: [
      {
        targetId: 'g8-slope-linear',
        label: 'y = kx Grows Into y = mx + b',
        explanation: 'Adding a starting fee $+b$ lifts a proportional line off the origin $(0,0)$!',
      },
      {
        targetId: 'g11-exp-log',
        label: 'Repeated Percent Change Becomes Exponential',
        explanation: 'Multiplying by $1.05$ every year creates compound exponential growth $(1.05)^t$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Harbor Market Discounts & Tax',
        realLifeSetting: 'Clockwork Outfitters',
        summaryByDepth: {
          story:
            'A $80 jacket is 25% off! Instead of two steps, realize 25% off leaves 75% to pay—so just multiply $80 × 0.75 = $60!',
          visual:
            'Every proportional relationship follows $y = kx$ (a straight line through $(0,0)$), and percent changes multiply by $(1 \\pm r)$.',
          formal:
            'Direct proportion $y = kx$ satisfies $y/x = k$ constantly for $x \\neq 0$; percent markup/discount acts as scalar multiplication by $(1 \\pm p/100)$.',
        },
        steps: [
          {
            heading: 'Check the Origin Test (0, 0)',
            body: '0 hours worked = $0 earned (Proportional!). $10 entry fee + $5/ride → 0 rides still costs $10 (NOT proportional!).',
            mathTex: 'y = kx \\implies (0,0) \\text{ must lie on the graph!}',
            visualHint: 'Does 0 items cost $0? If not, it isn’t proportional.',
          },
          {
            heading: 'The Up-Then-Down Percent Trap!',
            body: 'Raise $100 by 20% → $120. Now cut $120 by 20% → 20% of 120 is $24, dropping you to $96—NOT $100!',
            mathTex: '100 \\times 1.20 \\times 0.80 = 96',
            visualHint: 'The second 20% applies to a BIGGER base ($120), so it takes away more!',
          },
        ],
        misconception: {
          myth: 'Raising a price by 20% and then discounting by 20% puts it right back where it started.',
          truth: 'The base changed! 1.20 × 0.80 = 0.96, so you end up 4% lower!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Straight Rays From the Origin',
        realLifeSetting: 'Radar Graph',
        summaryByDepth: {
          story:
            'Watch a proportional beam shoot straight out of (0,0)! Steeper beams mean a larger constant $k$.',
          visual:
            'In any table of $(x,y)$ pairs, dividing every $y/x$ gives the exact same constant $k$ if and only if the relationship is proportional.',
          formal:
            'Collinearity with the origin $(0,0)$ characterizes homogeneous linear functions in $\\mathbb{R}^2$.',
        },
        steps: [
          {
            heading: 'Test Every Row With y ÷ x',
            body: 'If (2, 10), (3, 15), (5, 25) all share $y/x = 5$, then $y = 5x$!',
            mathTex: '\\frac{10}{2} = \\frac{15}{3} = \\frac{25}{5} = 5',
            visualHint: 'One rogue row breaks proportionality.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Percent Multiplier Blueprint',
        realLifeSetting: 'Finance Desk',
        summaryByDepth: {
          story:
            'Percent simply means "out of 100"! Turn any percent into a decimal by moving 2 places left (15% = 0.15).',
          visual:
            'Multiplying by $(1 + r)$ adds tax/tip in a single clean step; $(1 - r)$ applies a discount in one step.',
          formal:
            'Percent change $\\Delta\\% = \\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100\\%$.',
        },
        keyFormulaTex: 'y = kx, \\qquad \\text{Final} = \\text{Original} \\times (1 \\pm r)',
        symbolGuide: [
          { symbol: 'k', meaning: 'Constant of proportionality (unit rate y/x)' },
          { symbol: 'r', meaning: 'Percent rate written as a decimal (20% = 0.20)' },
        ],
        steps: [
          {
            heading: '10% Benchmark Mental Math',
            body: '10% of $60 is $6, so 15% tip is $6 + $3 = $9!',
            visualHint: 'Find 10% first by sliding the decimal 1 left, then build 5%, 20%, or 30%!',
          },
        ],
      },
    ],
    labType: 'ratio-scale',
    labVariant: 'proportional',
    labIntro:
      'Plot live Proportional Rays ($y = kx$) through $(0,0)$ and experiment with the Price & Percent Discount/Markup Simulator!',
    discoveryQuests: [
      {
        id: 'g7-prop-q1',
        prompt: 'Set the Constant of Proportionality $k = 2.5$ and inspect the point where $x = 4$ ($y = 10$).',
        hint: 'Slide Rate k to 2.5 in the Proportional Graph tab.',
        xpReward: 50,
      },
      {
        id: 'g7-prop-q2',
        prompt: 'Test the +20% then -20% Percent Trap on $100 to verify the final price lands at $96!',
        hint: 'Click the "Test +20% then -20% Trap" button in the Percent Simulator.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g7-prop-c1',
        type: 'numeric-input',
        title: 'Jacket Flash Sale',
        prompt: 'A $60 compass is 25% off! What is the sale price in dollars?',
        mathTex: '60 \\times (1 - 0.25) = ?',
        answer: 45,
        unit: '$',
        hints: [
          '25% is 1/4. What is 1/4 of $60?',
          'Subtract that $15 discount from $60.',
        ],
        explanation: '25% of $60 is $15, so $60 - $15 = $45.',
      },
      {
        id: 'g7-prop-c2',
        type: 'scenario-choice',
        title: 'Which Table Is Proportional?',
        prompt: 'Which $(x, y)$ relationship is truly proportional ($y = kx$)?',
        options: [
          { label: 'Biking at a steady 12 mph from mile 0: (1,12), (2,24), (3,36)', feedback: 'Yes! Passing through (0,0) with constant y/x = 12 makes it proportional.' },
          { label: 'Arcade entry $5 + $2 per game: (1,7), (2,9), (3,11)', feedback: 'Check y/x: 7/1 = 7, 9/2 = 4.5—not constant because of the $5 entry fee!' },
          { label: 'Square side vs. area: (1,1), (2,4), (3,9)', feedback: 'Area grows as x², not kx—the ratio y/x jumps from 1 to 2 to 3.' },
          { label: 'Countdown from 10: (0,10), (1,9), (2,8)', feedback: 'Does not pass through (0,0)!' },
        ],
        correctIndex: 0,
        hints: [
          'Divide y ÷ x for every row—it must stay identical AND (0,0) must work!',
          'Look for a steady rate with no starting fee.',
        ],
      },
      {
        id: 'g7-prop-c3',
        type: 'numeric-input',
        title: 'Stock Rebound Puzzle',
        prompt:
          'A token starts at $100, increases by 10% on Monday, and then drops by 10% on Tuesday. How many dollars is it worth Tuesday night?',
        mathTex: '100 \\times 1.10 \\times 0.90 = ?',
        answer: 99,
        unit: '$',
        hints: [
          'Monday: $100 + 10% = $110.',
          'Tuesday: take 10% of $110 ($11) away from $110!',
        ],
        explanation: '100 × 1.10 = 110, then 110 × 0.90 = $99.',
      },
    ],
    mapCoord: { col: 9, row: 1 },
  },
  {
    id: 'g7-linear-equations',
    title: 'Two-Step Linear Equations',
    shortTitle: 'Linear Equations',
    gradeLabel: 'Grade 7',
    gradeOrder: 9,
    realmId: 'clockwork-harbor',
    stageId: 'pattern-navigators',
    strand: 'algebra-functions',
    tagline: 'An equation is a balanced brass scale: do the exact same move to BOTH pans to isolate x!',
    realWorldHook: 'Splitting a dinner bill with a coupon, finding break-even hours, and weight puzzles.',
    prerequisites: ['g6-expressions-variables', 'g6-integers-negatives'],
    crossLinks: [
      {
        targetId: 'g8-slope-linear',
        label: 'Solving One Value Leads to Infinite (x, y) Solutions',
        explanation: 'Once you master solving $2x + 3 = 11$, graphing $y = 2x + 3$ reveals every input-output pair!',
      },
      {
        targetId: 'g8-systems-equations',
        label: 'Two Equations Meet at One Crossing Point',
        explanation: 'Balancing $2x + 4 = x + 9$ is literally finding where two lines intersect!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Brass Balance Scale',
        realLifeSetting: 'Harbor Assay Office',
        summaryByDepth: {
          story:
            'On the left pan sit 2 mystery $x$-crates and 3 gold coins. On the right pan sit 11 coins—perfectly level! Remove 3 coins from BOTH pans to keep it level (2x = 8), then split both pans in half (x = 4)!',
          visual:
            'Equations preserve truth under symmetric inverse operations applied equally to both sides.',
          formal:
            'Linear equations $ax + b = c$ ($a \\neq 0$) isolate $x$ in the field $\\mathbb{R}$ by applying additive inverse $(-b)$ followed by multiplicative inverse $(a^{-1})$.',
        },
        steps: [
          {
            heading: 'Unwrap Like Socks & Shoes!',
            body: 'To build $2x + 3$, you multiplied by 2 THEN added 3. To UNDO it, peel backward: subtract 3 FIRST, then divide by 2!',
            mathTex: '2x + 3 = 11 \\xrightarrow{-3} 2x = 8 \\xrightarrow{\\div 2} x = 4',
            visualHint: 'Take off your shoes before taking off your socks—undo the outer layer first!',
          },
          {
            heading: 'Always Plug Back In to Check!',
            body: 'Substitute $x = 4$ into $2(4) + 3$: $8 + 3 = 11$. Left matches Right!',
            visualHint: 'An equation check takes 3 seconds and guarantees 100% accuracy.',
          },
        ],
        misconception: {
          myth: 'Only subtract 3 from the right side—or divide only 2x by 2 without dividing the other side.',
          truth: 'A scale tips if you touch only one pan! Every operation applies to the ENTIRE left side AND ENTIRE right side.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Backtracking Flow Machine',
        realLifeSetting: 'Clockwork Pipeline',
        summaryByDepth: {
          story:
            'Run the number machine in reverse! Every "+3" becomes "-3" and every "×2" becomes "÷2".',
          visual:
            'Function-inversion arrows reverse each step in opposite order.',
          formal:
            'Inverting composite map $f(x) = g(h(x))$ yields $f^{-1}(y) = h^{-1}(g^{-1}(y))$.',
        },
        steps: [
          {
            heading: 'Forward vs. Reverse Path',
            body: '$x \\xrightarrow{\\times 3} 3x \\xrightarrow{-2} 10$. Reverse: $10 \\xrightarrow{+2} 12 \\xrightarrow{\\div 3} 4$!',
            mathTex: '3x - 2 = 10 \\implies x = 4',
            visualHint: 'Flip every arrow and flip every operation!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Variables on Both Sides',
        realLifeSetting: 'Cargo Comparison',
        summaryByDepth: {
          story:
            'What if both pans hold mystery crates, like $2x + 4 = x + 9$? Take 1 crate off BOTH pans first!',
          visual:
            'Removing matching $x$-terms from both sides reduces $ax + b = cx + d$ into a standard two-step equation.',
          formal:
            '$(a - c)x = d - b \\implies x = \\frac{d - b}{a - c}$ for $a \\neq c$.',
        },
        keyFormulaTex: 'ax + b = c \\implies x = \\frac{c - b}{a}',
        symbolGuide: [
          { symbol: 'a', meaning: 'Coefficient (crates attached to x)' },
          { symbol: 'x', meaning: 'Unknown solution value that balances both pans' },
        ],
        steps: [
          {
            heading: 'Check Inequalities Flip on Negatives!',
            body: 'In inequalities like $-2x < 6$, dividing by $-2$ flips $<$ to $>$ ($x > -3$) because negatives reverse the number line!',
            mathTex: '-2x < 6 \\implies x > -3',
            visualHint: '2 < 4, yet -2 > -4! Multiplying by -1 flips order.',
          },
        ],
      },
    ],
    labType: 'algebra-balance',
    labVariant: 'equations',
    labIntro:
      'Operate a real physics-tilting Brass Balance Scale! Click equal moves (-1, +1, -x, ÷2, ÷3) on BOTH pans simultaneously until $x$ stands completely alone.',
    discoveryQuests: [
      {
        id: 'g7-eq-q1',
        prompt: 'Solve $2x + 3 = 11$ on the Balance Scale by isolating $1x$ on the left pan!',
        hint: 'Click "-3 Both Sides", then click "÷2 Both Sides" to reveal x = 4.',
        xpReward: 55,
      },
      {
        id: 'g7-eq-q2',
        prompt: 'Switch to equation #3 ($2x + 4 = x + 9$) and solve it with variables on both pans!',
        hint: 'Select Equation 3, click "-x Both Sides", then "-4 Both Sides".',
        xpReward: 60,
      },
    ],
    challenges: [
      {
        id: 'g7-eq-c1',
        type: 'numeric-input',
        title: 'Solve the Two-Step Scale',
        prompt: 'Solve for $x$ in the balanced equation:',
        mathTex: '3x - 5 = 16',
        answer: 7,
        hints: [
          'First undo -5 by adding +5 to both sides: 3x = 21.',
          'Now divide both sides by 3.',
        ],
        explanation: 'Add 5 to get 3x = 21, then divide by 3 to get x = 7.',
      },
      {
        id: 'g7-eq-c2',
        type: 'interactive-target',
        title: 'Balance the Scale!',
        prompt: 'Adjust $x$ on the left pan ($2x + 3$) until it balances the right pan ($13$).',
        sliderLabel: 'Value of x',
        min: 0,
        max: 10,
        step: 1,
        initial: 1,
        target: 5,
        tolerance: 0,
        visualMode: 'balance-scale',
        visualContext: { coeff: 2, offset: 3, rhs: 13 },
        hints: [
          '2x + 3 = 13 means 2x = 10.',
          'Set x = 5 so 2(5) + 3 = 13.',
        ],
        explanation: 'At x = 5, left pan 2(5) + 3 = 13 matches the right pan!',
      },
      {
        id: 'g7-eq-c3',
        type: 'step-builder',
        title: 'Order of Unwrapping',
        prompt: 'Put the steps in the right order to solve $4x + 7 = 31$:',
        steps: [
          'Subtract 7 from both sides to get 4x = 24',
          'Divide both sides by 4 to isolate x = 6',
          'Check by plugging x = 6 back in: 4(6) + 7 = 31',
        ],
        hints: [
          'Peel off the outer +7 before dividing by 4.',
          'Always verify at the end!',
        ],
        explanation: 'Undo addition/subtraction first (4x = 24), then undo multiplication (x = 6), then verify.',
      },
    ],
    mapCoord: { col: 9, row: 2 },
  },
  {
    id: 'g7-circles-pi',
    title: 'Circles & the Discovery of Pi',
    shortTitle: 'Circles & Pi',
    gradeLabel: 'Grade 7',
    gradeOrder: 9,
    realmId: 'clockwork-harbor',
    stageId: 'pattern-navigators',
    strand: 'geometry-spatial',
    tagline: 'Every circle—coin or planet—wraps its circumference just over 3.14 times its diameter!',
    realWorldHook: 'Bicycle wheel distance per spin, pizza area value, and clockwork gears.',
    prerequisites: ['g3-area-perimeter', 'g6-ratios-rates'],
    crossLinks: [
      {
        targetId: 'g10-3d-solids-surface',
        label: 'Circles Spin Into Cylinders, Cones & Spheres',
        explanation: 'Circle area $\\pi r^2$ and circumference $2\\pi r$ power every round 3D solid!',
      },
      {
        targetId: 'g11-unit-circle-waves',
        label: 'Circumference 2π Inspires Radians',
        explanation: 'Walking distance $2\\pi$ around a unit circle defines radian measure for trig waves!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Unrolling a Bicycle Wheel',
        realLifeSetting: 'Harbor Bike Path',
        summaryByDepth: {
          story:
            'Paint a dot on the bottom of a bicycle wheel and roll it exactly ONE full turn along a ruler. Measure the paint trail—it ALWAYS equals 3.14159... times the wheel’s width (diameter)!',
          visual:
            '$\\pi \\approx 3.14159$ is the universal ratio $\\frac{C}{d}$ shared by EVERY circle in the universe!',
          formal:
            'Euclidean similarity of all circles fixes $C/d = \\pi$, giving $C = \\pi d = 2\\pi r$ and area $A = \\pi r^2$.',
        },
        steps: [
          {
            heading: 'Radius vs. Diameter',
            body: 'Diameter $d$ goes all the way across through the center; Radius $r$ goes halfway from center to rim ($d = 2r$).',
            mathTex: 'd = 2r \\qquad \\pi = \\frac{C}{d} \\approx 3.14159',
            visualHint: 'Watch out: half-way is Radius (r), full-way across is Diameter (d)!',
          },
        ],
        misconception: {
          myth: 'Doubling a pizza’s radius doubles its area.',
          truth: 'Area uses $r^2$! Doubling the radius makes a $2^2 = 4$ TIMES bigger pizza—that’s why a 16-inch pizza has 4× the pizza of an 8-inch one!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Rearranging Pizza Wedges Into a Rectangle',
        realLifeSetting: 'Geometric Kitchen',
        summaryByDepth: {
          story:
            'Slice a circle into 16 thin wedges and interlock half pointing up, half pointing down—they morph into a neat rectangle of height $r$ and base $\\pi r$!',
          visual:
            'Because half the circumference ($\\frac{1}{2} \\cdot 2\\pi r = \\pi r$) forms the base and radius $r$ forms the height, Area = $(\\pi r) \\times r = \\pi r^2$!',
          formal:
            'Archimedes’ sector rearrangement takes $n \\to \\infty$ sectors to converge to a rectangle of dimensions $\\pi r \\times r$.',
        },
        steps: [
          {
            heading: 'Why Area Is πr²',
            body: 'Base = half the rim ($\\pi r$). Height = radius ($r$). Base × Height = $\\pi r^2$!',
            mathTex: 'A = (\\pi r) \\cdot r = \\pi r^2',
            visualHint: 'Slide the sector count up to 32 to watch the bumpy edge flatten straight!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Circumference vs. Area Formulas',
        realLifeSetting: 'Gear Blueprint',
        summaryByDepth: {
          story:
            'Remember which formula is length vs. area by its units: $2\\pi r$ has one $r$ (1D rim length), while $\\pi r^2$ has $r$-squared (2D flat area)!',
          visual:
            'Keep answers exact in terms of $\\pi$ (like $12\\pi$) or approximate with $\\pi \\approx 3.14$.',
          formal:
            'Sector arc length $s = \\frac{\\theta}{360^\\circ}(2\\pi r)$ and sector area $A_{\\text{sec}} = \\frac{\\theta}{360^\\circ}(\\pi r^2)$.',
        },
        keyFormulaTex: 'C = 2\\pi r = \\pi d, \\qquad A = \\pi r^2',
        symbolGuide: [
          { symbol: '\\pi', meaning: 'Pi (≈ 3.1416) — ratio of circumference to diameter' },
          { symbol: 'r', meaning: 'Radius — center to outer rim' },
        ],
        steps: [
          {
            heading: 'Watch Diameter Traps!',
            body: 'If a problem gives Diameter = 10 cm, cut it in half to $r = 5$ cm BEFORE computing $A = \\pi (5^2) = 25\\pi$!',
            mathTex: 'd = 10 \\implies r = 5 \\implies A = 25\\pi',
            visualHint: 'Always ask: did they hand me Radius or Diameter?',
          },
        ],
      },
    ],
    labType: 'geometry-transform',
    labVariant: 'circles-pi',
    labIntro:
      'Roll a wheel to unroll $\\pi d$ across a ruler, then slice a glowing circle into $N$ wedges that physically rearrange into a rectangle of area $\\pi r \\times r = \\pi r^2$!',
    discoveryQuests: [
      {
        id: 'g7-pi-q1',
        prompt: 'Roll the wheel 100% along the track and verify that Circumference ÷ Diameter always equals $\\pi \\approx 3.14$!',
        hint: 'Drag the "Roll Wheel" slider all the way to 100%.',
        xpReward: 50,
      },
      {
        id: 'g7-pi-q2',
        prompt: 'Increase the Wedge Slicer to 24+ sectors and unfold them into the $\\pi r \\times r$ rectangle!',
        hint: 'Slide Sectors ≥ 24 and click "Unfold Into Rectangle".',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g7-pi-c1',
        type: 'numeric-input',
        title: 'Bicycle Wheel Distance',
        prompt:
          'A bicycle wheel has a diameter of 20 inches. Using $\\pi \\approx 3.14$, how many inches forward does the bike travel in 1 full turn?',
        mathTex: 'C = \\pi d \\approx 3.14 \\times 20 = ?',
        answer: 62.8,
        tolerance: 0.2,
        unit: 'in',
        hints: [
          'Circumference = π × diameter.',
          'Multiply 3.14 × 20.',
        ],
        explanation: 'C = πd ≈ 3.14 × 20 = 62.8 inches.',
      },
      {
        id: 'g7-pi-c2',
        type: 'scenario-choice',
        title: 'The 16-Inch Pizza Value',
        prompt:
          'A 16-inch diameter pizza costs twice as much as an 8-inch diameter pizza. How much MORE pizza do you get in the 16-inch pie?',
        options: [
          { label: '4 times as much pizza (area scales as r²)!', feedback: 'Yes! Radius doubled from 4" to 8", so Area quadrupled (64π vs 16π)!' },
          { label: '2 times as much pizza', feedback: 'Careful—circumference doubles, NOT area! Area multiplies two dimensions (r × r).' },
          { label: '8 times as much pizza', feedback: '8× happens for 3D volume (2³), while flat pizza area is 2D (2² = 4×)!' },
          { label: 'The exact same amount', feedback: 'A 16-inch pizza is dramatically larger than an 8-inch one.' },
        ],
        correctIndex: 0,
        hints: [
          'Compare Area = πr² for r = 4 vs. r = 8.',
          '16π vs. 64π!',
        ],
      },
      {
        id: 'g7-pi-c3',
        type: 'numeric-input',
        title: 'Garden Pond Area',
        prompt:
          'A circular fountain has a DIAMETER of 10 meters. Using $\\pi \\approx 3.14$, what is its area in square meters?',
        mathTex: 'A = \\pi r^2 \\quad (d = 10)',
        answer: 78.5,
        tolerance: 0.3,
        unit: 'm²',
        hints: [
          'First cut the diameter 10 in half to get radius r = 5!',
          'Compute 3.14 × 5² = 3.14 × 25.',
        ],
        explanation: 'Radius r = 10/2 = 5 m, so Area = 3.14 × 25 = 78.5 m².',
      },
    ],
    mapCoord: { col: 9, row: 2 },
  },
  {
    id: 'g7-probability',
    title: 'Probability & Chance Experiments',
    shortTitle: 'Probability',
    gradeLabel: 'Grade 7',
    gradeOrder: 9,
    realmId: 'clockwork-harbor',
    stageId: 'pattern-navigators',
    strand: 'data-probability',
    tagline: 'Short-term spins are noisy; hundreds of trials converge toward exact theoretical odds!',
    realWorldHook: 'Board game dice, weather forecasts, carnival spinners, and coin streaks.',
    prerequisites: ['g5-fraction-ops', 'g7-proportional-percent'],
    crossLinks: [
      {
        targetId: 'g12-probability-normal',
        label: 'Repeated Coin Flips Shape the Bell Curve',
        explanation: 'Spinning or flipping hundreds of times converges naturally to the Normal Distribution!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Harbor Carnival Spinner',
        realLifeSetting: 'Boardwalk Carnival',
        summaryByDepth: {
          story:
            'A spinner has 4 equal slices: 1 Gold and 3 Blue. Each spin has a 1/4 (25%) chance of Gold. Spin 4 times and you might get 0 Golds—but spin 400 times and Gold lands super close to 25%!',
          visual:
            'Probability lives between 0 (impossible) and 1 (certain); Empirical frequency converges toward Theoretical probability via the Law of Large Numbers.',
          formal:
            'In a uniform sample space $\\Omega$, $P(E) = |E|/|\\Omega| \\in [0,1]$, and empirical relative frequency $\\hat{p}_n \\to P(E)$ almost surely as $n \\to \\infty$.',
        },
        steps: [
          {
            heading: 'Beware the Gambler’s Fallacy!',
            body: 'If a fair coin lands Heads 5 times in a row, the coin has NO memory—the 6th flip is STILL 50% Heads, not "due for Tails"!',
            visualHint: 'Coins have no brains or notebooks to keep score!',
          },
          {
            heading: 'Compound Events Multiply',
            body: 'Chance of Heads on Coin 1 (1/2) AND Heads on Coin 2 (1/2) = 1/2 × 1/2 = 1/4!',
            mathTex: 'P(A \\text{ and } B) = P(A) \\cdot P(B) \\quad \\text{(independent)}',
            visualHint: 'Draw a 2×2 outcome grid: HH, HT, TH, TT—only 1 out of 4 is HH!',
          },
        ],
        misconception: {
          myth: 'After flipping Heads 4 times in a row, Tails is much more likely next.',
          truth: 'Independent events don’t remember past outcomes! Every fair coin flip remains exactly 50/50.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Tree Diagrams & Outcome Grids',
        realLifeSetting: 'Game Designer Studio',
        summaryByDepth: {
          story:
            'Roll two dice! Lay out a 6×6 grid of all 36 pairs to see instantly why rolling a sum of 7 (6 ways!) crushes rolling a 12 (only 1 way!).',
          visual:
            '2D sample-space grids reveal why sums near the middle (7) occur far more often than extremes (2 or 12).',
          formal:
            'Product sample space $\\Omega_1 \\times \\Omega_2$ enumerates equiprobable elementary outcomes.',
        },
        steps: [
          {
            heading: 'Complements Make Life Easy',
            body: 'Chance of rolling AT LEAST ONE 6? Subtract "no 6s" from 1! Sometimes the opposite event is way easier to count.',
            mathTex: 'P(\\text{not } A) = 1 - P(A)',
            visualHint: 'If chance of rain is 30%, chance of NO rain is 100% - 30% = 70%.',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Theoretical vs. Experimental',
        realLifeSetting: 'Simulation Engine',
        summaryByDepth: {
          story:
            'Small samples bounce wildly; large samples settle down smoothly onto the true mathematical odds.',
          visual:
            'Comparing 10 spins vs. 200 spins shows random variance shrinking as sample size grows.',
          formal:
            'Standard error of proportion scales as $\\sqrt{p(1-p)/n}$, shrinking proportionally to $1/\\sqrt{n}$.',
        },
        keyFormulaTex: 'P(E) = \\frac{\\text{Favorable Outcomes}}{\\text{Total Equally Likely Outcomes}}',
        symbolGuide: [
          { symbol: 'P(E)', meaning: 'Probability of event E, from 0 (never) to 1 (always)' },
          { symbol: '1 - P(E)', meaning: 'Complement — probability that E does NOT happen' },
        ],
        steps: [
          {
            heading: 'Convert Odds Seamlessly',
            body: '1/4 = 0.25 = 25%. Probability speaks fractions, decimals, and percents fluently!',
            visualHint: 'Multiply probability × total trials to predict expected hits.',
          },
        ],
      },
    ],
    labType: 'data-probability',
    labVariant: 'probability',
    labIntro:
      'Customize a colored Carnival Spinner and run 1×, 20×, or 200× simulations! Watch chaotic early bars converge onto exact theoretical probabilities.',
    discoveryQuests: [
      {
        id: 'g7-prob-q1',
        prompt: 'Run at least 200 spins on the Spinner to watch empirical % converge close to theoretical %!',
        hint: 'Click the "Spin 200×" button.',
        xpReward: 50,
      },
      {
        id: 'g7-prob-q2',
        prompt: 'Adjust the spinner slices so Gold has a 50% theoretical chance and run a batch of spins.',
        hint: 'Set Gold slices equal to half of Total Slices (e.g. 4 out of 8) and spin!',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g7-prob-c1',
        type: 'scenario-choice',
        title: 'The Fair Coin Streak',
        prompt:
          'A fair coin just landed Heads 5 times in a row! What is the probability the 6th flip lands Tails?',
        options: [
          { label: 'Still 50% (1/2) — coins have no memory!', feedback: 'Correct! Each flip is completely independent of past flips.' },
          { label: 'Greater than 50%, because Tails is "overdue"', feedback: 'That’s the classic Gambler’s Fallacy! The coin cannot remember previous flips.' },
          { label: 'Less than 50%, because the coin is hot for Heads', feedback: 'A fair coin has balanced 50/50 physics on every single toss.' },
          { label: '100% guaranteed Tails', feedback: 'Streak runs of 6 Heads happen 1 out of 64 times naturally!' },
        ],
        correctIndex: 0,
        hints: [
          'Does a coin know what happened on the first 5 flips?',
          'Every flip of a fair coin has 2 equally likely sides.',
        ],
      },
      {
        id: 'g7-prob-c2',
        type: 'numeric-input',
        title: 'Double Coin Flip',
        prompt:
          'You flip two fair coins at once. What percent (%) chance is there that BOTH coins land Heads?',
        mathTex: '\\frac{1}{2} \\times \\frac{1}{2} = ?',
        answer: 25,
        unit: '%',
        hints: [
          'List the 4 equally likely pairs: HH, HT, TH, TT.',
          '1 out of 4 equals what percentage?',
        ],
        explanation: '1/2 × 1/2 = 1/4 = 25%.',
      },
      {
        id: 'g7-prob-c3',
        type: 'numeric-input',
        title: 'Predicted Winners',
        prompt:
          'A mystery bag holds 3 golden tokens and 7 silver tokens. If you draw a token (and put it back) 200 times, how many golden tokens do you EXPECT to draw?',
        answer: 60,
        unit: 'tokens',
        hints: [
          'Probability of gold is 3 out of (3 + 7) = 3/10.',
          'Multiply 3/10 × 200.',
        ],
        explanation: 'P(gold) = 3/10 = 0.30, and 0.30 × 200 = 60 golden tokens.',
      },
    ],
    mapCoord: { col: 9, row: 3 },
  },
];
