import { ConceptNode } from '../types/curriculum';

export const CONCEPTS_89: ConceptNode[] = [
  {
    id: 'g8-slope-linear',
    title: 'Slope & Linear Functions',
    shortTitle: 'Slope & Lines',
    gradeLabel: 'Grade 8',
    gradeOrder: 10,
    realmId: 'prism-spire',
    stageId: 'pattern-navigators',
    strand: 'algebra-functions',
    tagline: 'Every straight line is built from just two numbers: where it starts (b) and how fast it climbs (m)!',
    realWorldHook: 'Ski-slope steepness, cell phone monthly plans, and constant-speed road trips.',
    prerequisites: ['g7-proportional-percent', 'g7-linear-equations', 'g5-volume-3d'],
    crossLinks: [
      {
        targetId: 'g12-derivatives',
        label: 'Constant Slope Evolves Into Calculus Derivatives',
        explanation: 'Straight lines have constant slope everywhere; Calculus measures instantaneous slope at every point of a curve!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Mountain Gondola & Phone Plan',
        realLifeSetting: 'Prism Ski Resort',
        summaryByDepth: {
          story:
            'A gondola station starts at 200 m elevation ($b = 200$) and climbs 50 meters every minute ($m = 50$). Where are you after $x$ minutes? $y = 50x + 200$!',
          visual:
            'Slope $m = \\frac{\\text{Rise}}{\\text{Run}}$ measures vertical change per 1 unit right; $b$ is the y-intercept starting height at $x = 0$.',
          formal:
            'Affine linear functions $f(x) = mx + b$ exhibit constant first differences $\\frac{f(x_2)-f(x_1)}{x_2-x_1} = m$ across any two distinct points.',
        },
        steps: [
          {
            heading: 'Rise Over Run Between Any Two Points',
            body: 'From $(1, 3)$ to $(4, 9)$, you go UP $+6$ (Rise) and RIGHT $+3$ (Run), so Slope $m = 6/3 = 2$!',
            mathTex: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{9 - 3}{4 - 1} = 2',
            visualHint: 'Always climb Rise (vertical) on top, walk Run (horizontal) on bottom!',
          },
          {
            heading: 'Four Directions of Slope',
            body: 'Positive $m$ climbs uphill left-to-right; Negative $m$ slides downhill; Zero $m$ is flat horizontal; Vertical walls have UNDEFINED slope!',
            visualHint: 'Horizontal floor has 0 rise (0/5 = 0). Vertical cliff has 0 run (5/0 = undefined!).',
          },
        ],
        misconception: {
          myth: 'Slope is Run divided by Rise ($\\Delta x / \\Delta y$).',
          truth: 'Think of climbing stairs: you RISE vertically per unit you RUN horizontally ($\\Delta y / \\Delta x$). Steeper stairs = bigger Rise!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Similar Slope Triangles',
        realLifeSetting: 'Prism Staircase',
        summaryByDepth: {
          story:
            'Whether you draw a tiny 1-step triangle or a giant 4-step triangle on the same ramp, their Rise÷Run ratios are identical!',
          visual:
            'All right triangles along a line are AA-similar, geometrically proving why slope is constant everywhere on a straight line.',
          formal:
            'Thales’ similarity theorem guarantees invariance of $\\frac{\\Delta y}{\\Delta x}$ along any Euclidean line.',
        },
        steps: [
          {
            heading: 'Parallel Lines Share Slope',
            body: 'Two ramps with the same slope $m$ (like $y = 2x + 1$ and $y = 2x - 4$) never meet—they are parallel!',
            mathTex: 'm_1 = m_2 \\implies \\text{Parallel}',
            visualHint: 'Equal steepness at different starting heights!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Slope-Intercept Blueprint',
        realLifeSetting: 'Telemetry Console',
        summaryByDepth: {
          story:
            'Spot a linear equation instantly: $y = mx + b$ has $x$ to the first power—no $x^2$, no $\\sqrt{x}$!',
          visual:
            'Slope $m$ scales rate of change; $b$ shifts the entire line vertically without tilting it.',
          formal:
            'Perpendicular non-vertical lines satisfy $m_1 m_2 = -1$ (negative reciprocal slopes).',
        },
        keyFormulaTex: 'y = mx + b, \\qquad m = \\frac{y_2 - y_1}{x_2 - x_1}',
        symbolGuide: [
          { symbol: 'm', meaning: 'Slope (rate of change: Rise per 1 Run)' },
          { symbol: 'b', meaning: 'y-intercept (value of y when x = 0)' },
        ],
        steps: [
          {
            heading: 'Plot Any Line in 2 Seconds',
            body: 'Dot $(0, b)$ on the y-axis first, then step Right 1 and Up/Down $m$ to drop your second dot!',
            visualHint: 'Anchor at b, then climb by m!',
          },
        ],
      },
    ],
    labType: 'function-graph',
    labVariant: 'linear',
    labIntro:
      'Steer the Prism Gondola along $y = mx + b$! Adjust Slope $m$ and Intercept $b$, inspect the glowing Rise/Run triangle, and watch live rate-of-change telemetry.',
    discoveryQuests: [
      {
        id: 'g8-slope-q1',
        prompt: 'Build the line $y = 2x - 1$ (Slope $m = 2$, y-intercept $b = -1$).',
        hint: 'Slide Slope m to 2 and Intercept b to -1.',
        xpReward: 50,
      },
      {
        id: 'g8-slope-q2',
        prompt: 'Set Slope $m = 0$ to inspect a flat horizontal line with zero rate of change!',
        hint: 'Drag Slope m directly onto 0.',
        xpReward: 50,
      },
    ],
    challenges: [
      {
        id: 'g8-slope-c1',
        type: 'numeric-input',
        title: 'Compute the Ramp Slope',
        prompt:
          'A skateboard ramp passes through $(1, 2)$ and $(5, 10)$. What is the slope $m$ of the ramp?',
        mathTex: 'm = \\frac{10 - 2}{5 - 1} = ?',
        answer: 2,
        hints: [
          'Rise = 10 - 2 = 8.',
          'Run = 5 - 1 = 4. Divide Rise ÷ Run!',
        ],
        explanation: 'Rise is 8 and Run is 4, so slope m = 8/4 = 2.',
      },
      {
        id: 'g8-slope-c2',
        type: 'interactive-target',
        title: 'Aim the Gondola Slope',
        prompt: 'Starting at $b = 1$, adjust Slope $m$ so the line passes through $(4, 7)$!',
        sliderLabel: 'Slope (m)',
        min: -3,
        max: 4,
        step: 0.5,
        initial: 0.5,
        target: 1.5,
        tolerance: 0.1,
        visualMode: 'linear-slope',
        visualContext: { b: 1, targetX: 4, targetY: 7 },
        hints: [
          'From (0, 1) to (4, 7), Rise = 6 and Run = 4.',
          '6 ÷ 4 = 1.5.',
        ],
        explanation: 'y = 1.5(4) + 1 = 6 + 1 = 7!',
      },
      {
        id: 'g8-slope-c3',
        type: 'scenario-choice',
        title: 'Scooter Rental Pricing',
        prompt:
          'A city scooter costs $3 to unlock plus $0.50 per minute. Which equation models total cost $C$ after $t$ minutes?',
        options: [
          { label: 'C = 0.50t + 3', feedback: 'Yes! $3 is the fixed starting y-intercept (b), and $0.50/min is the slope (m)!' },
          { label: 'C = 3t + 0.50', feedback: 'That charges $3 per minute instead of $3 once to unlock!' },
          { label: 'C = 3.50t', feedback: 'You cannot combine the per-minute rate ($0.50t) with the one-time unlock fee ($3)!' },
          { label: 'C = 0.50t - 3', feedback: 'The unlock fee adds $3 to your bill rather than subtracting.' },
        ],
        correctIndex: 0,
        hints: [
          'At t = 0 minutes, what do you pay just to unlock? That is b!',
          'What repeats every minute? That multiplies t!',
        ],
      },
    ],
    mapCoord: { col: 10, row: 1 },
  },
  {
    id: 'g8-systems-equations',
    title: 'Systems of Linear Equations',
    shortTitle: 'Systems of Eq.',
    gradeLabel: 'Grades 8–9',
    gradeOrder: 11,
    realmId: 'prism-spire',
    stageId: 'pattern-navigators',
    strand: 'algebra-functions',
    tagline: 'Two linear conditions cross at the ONE golden point that satisfies BOTH stories at once!',
    realWorldHook: 'Break-even points between two membership plans, and two trains meeting on a track.',
    prerequisites: ['g8-slope-linear'],
    crossLinks: [
      {
        targetId: 'g11-complex-vectors',
        label: 'Systems Become Matrix Equations Ax = b',
        explanation: 'Solving two lines together generalizes to solving $n$ equations with matrices in Linear Algebra!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Two Gym Plans Break Even',
        realLifeSetting: 'Prism Fitness Club',
        summaryByDepth: {
          story:
            'Plan A charges $20/visit with $0 fee ($y = 20x$). Plan B charges $40 membership + $10/visit ($y = 10x + 40$). At 4 visits, BOTH cost $80! Past 4 visits, Plan B wins!',
          visual:
            'A system’s solution $(x, y)$ is the geometric intersection point lying on BOTH lines simultaneously.',
          formal:
            'A $2\\times 2$ linear system has a unique solution when slopes differ ($m_1 \\neq m_2$), zero solutions if parallel ($m_1 = m_2, b_1 \\neq b_2$), and infinitely many if coincident.',
        },
        steps: [
          {
            heading: 'Set Them Equal (Substitution)',
            body: 'When both equal $y$, equate $20x = 10x + 40 \\implies 10x = 40 \\implies x = 4$ visits!',
            mathTex: '20x = 10x + 40 \\implies x = 4, \\ y = 80',
            visualHint: 'Where two prices tie, the two y-values must be identical!',
          },
          {
            heading: 'Elimination by Adding Equations',
            body: 'If you have $x + y = 10$ and $x - y = 4$, ADD both equations straight down: $+y$ and $-y$ cancel out, leaving $2x = 14 \\implies x = 7$!',
            mathTex: '(x+y) + (x-y) = 10+4 \\implies 2x = 14',
            visualHint: 'Stack equations like coins so opposite terms cancel cleanly!',
          },
        ],
        misconception: {
          myth: 'Every pair of lines crosses at exactly one point.',
          truth: 'Parallel lines (same slope, different intercepts) NEVER meet (0 solutions), and identical lines overlap everywhere (∞ solutions)!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Intersection Beacon',
        realLifeSetting: 'Air Traffic Radar',
        summaryByDepth: {
          story:
            'Watch two colored beams cross on the coordinate plane—a golden beacon pulses right at their shared $(x, y)$ coordinate!',
          visual:
            'Tilting either slope shifts the intersection beacon dynamically; matching slopes makes the beacon vanish to infinity.',
          formal:
            'Determinant non-vanishing ($m_1 - m_2 \\neq 0$) guarantees unique intersection in $\\mathbb{R}^2$.',
        },
        steps: [
          {
            heading: 'Spot Parallel Systems Before Graphing',
            body: '$y = 3x + 2$ and $y = 3x - 5$ both climb at slope 3—parallel tracks never cross!',
            mathTex: 'm_1 = m_2 = 3 \\implies \\text{No Solution}',
            visualHint: 'Same slope, different y-intercept = zero intersections!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Choose Your Best Weapon',
        realLifeSetting: 'Solver Toolbox',
        summaryByDepth: {
          story:
            'Graphing shows the big picture; Substitution shines when $y = \\dots$; Elimination crushes standard $Ax + By = C$!',
          visual:
            'All three methods produce the exact same $(x, y)$ pair.',
          formal:
            'Row reduction (Gaussian elimination) preserves solution sets under elementary linear combinations.',
        },
        keyFormulaTex: '\\begin{cases} y = m_1 x + b_1 \\\\ y = m_2 x + b_2 \\end{cases} \\implies x = \\frac{b_2 - b_1}{m_1 - m_2}',
        symbolGuide: [
          { symbol: '(x^*, y^*)', meaning: 'Intersection coordinate satisfying BOTH equations' },
        ],
        steps: [
          {
            heading: 'Don’t Stop at x—Find y Too!',
            body: 'A system’s solution is an ordered pair $(x, y)$, so plug $x$ back in to grab $y$!',
            visualHint: 'Two unknowns need two numbers in your final answer.',
          },
        ],
      },
    ],
    labType: 'function-graph',
    labVariant: 'systems',
    labIntro:
      'Tune TWO linear plans simultaneously and watch the glowing Gold Intersection Beacon track their exact break-even point $(x, y)$ in real time!',
    discoveryQuests: [
      {
        id: 'g8-sys-q1',
        prompt: 'Adjust the two lines so they intersect cleanly at $(2, 5)$ (or any exact integer crossing)!',
        hint: 'Try Line 1: y = 2x + 1 and Line 2: y = -x + 7 (crosses at x=2, y=5)!',
        xpReward: 55,
      },
      {
        id: 'g8-sys-q2',
        prompt: 'Make both lines PARALLEL (equal slopes, different y-intercepts) so the system has 0 solutions!',
        hint: 'Set m1 = m2 while keeping b1 ≠ b2.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g8-sys-c1',
        type: 'numeric-input',
        title: 'Elimination Goldmine',
        prompt: 'Given $x + y = 14$ and $x - y = 6$, what is the value of $x$?',
        mathTex: '\\begin{cases} x + y = 14 \\\\ x - y = 6 \\end{cases}',
        answer: 10,
        hints: [
          'Add the two equations together so +y and -y cancel out!',
          '2x = 20 → x = ?',
        ],
        explanation: 'Adding gives 2x = 20, so x = 10 (and y = 4).',
      },
      {
        id: 'g8-sys-c2',
        type: 'numeric-input',
        title: 'Streaming Plan Break-Even',
        prompt:
          'Plan A costs $12 per month ($y = 12x$). Plan B costs $30 upfront plus $6 per month ($y = 6x + 30$). After how many months $x$ do BOTH plans cost the exact same?',
        answer: 5,
        unit: 'months',
        hints: [
          'Set 12x = 6x + 30.',
          'Subtract 6x from both sides: 6x = 30.',
        ],
        explanation: '12x = 6x + 30 gives 6x = 30, so x = 5 months (both cost $60).',
      },
      {
        id: 'g8-sys-c3',
        type: 'scenario-choice',
        title: 'Parallel Tracks Mystery',
        prompt: 'How many solutions does the system $y = 4x + 3$ and $y = 4x - 2$ have?',
        options: [
          { label: 'Zero solutions (the lines are parallel and never intersect)', feedback: 'Spot on! Same slope (4) with different y-intercepts means parallel lines!' },
          { label: 'One solution at (4, 3)', feedback: 'Plug in x=4: 4(4)+3 = 19 ≠ 3.' },
          { label: 'Infinitely many solutions', feedback: 'Infinitely many only happens when BOTH slope AND y-intercept match!' },
          { label: 'Two solutions', feedback: 'Two straight lines can never cross at two distinct points.' },
        ],
        correctIndex: 0,
        hints: [
          'Compare the slopes of both lines.',
          'Both have m = 4, but b = +3 vs. b = -2.',
        ],
      },
    ],
    mapCoord: { col: 11, row: 1 },
  },
  {
    id: 'g8-pythagorean',
    title: 'The Pythagorean Theorem',
    shortTitle: 'Pythagoras',
    gradeLabel: 'Grade 8',
    gradeOrder: 10,
    realmId: 'prism-spire',
    stageId: 'pattern-navigators',
    strand: 'geometry-spatial',
    tagline: 'The squares built on the two right-angle legs pour EXACTLY full into the hypotenuse square!',
    realWorldHook: 'Diagonal screen sizes, ladder safety reach, and GPS straight-line distance.',
    prerequisites: ['g3-area-perimeter', 'g4-angles-lines', 'g7-linear-equations'],
    crossLinks: [
      {
        targetId: 'g11-unit-circle-waves',
        label: 'sin²θ + cos²θ = 1 IS Pythagoras!',
        explanation: 'Every point $(\\cos\\theta, \\sin\\theta)$ on the Unit Circle obeys $x^2 + y^2 = 1^2$!',
      },
      {
        targetId: 'g11-complex-vectors',
        label: 'Vector Magnitude Uses a² + b² = c²',
        explanation: 'The speed/length of any 2D vector $\\langle v_x, v_y\\rangle$ is $\\sqrt{v_x^2 + v_y^2}$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Shortcut Across the Park',
        realLifeSetting: 'City Plaza & Ladder',
        summaryByDepth: {
          story:
            'Walk 3 blocks East and 4 blocks North—that’s 7 blocks around the corner. Cut diagonally across the grass and it’s only $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$ blocks!',
          visual:
            'Building physical squares off each side of a right triangle proves $a^2 + b^2 = c^2$—the two leg squares combine to match the hypotenuse square.',
          formal:
            'In any Euclidean right triangle with legs $a, b$ and hypotenuse $c$ opposite the $90^\\circ$ angle, $a^2 + b^2 = c^2$, inducing the Euclidean metric $d(P,Q) = \\sqrt{\\Delta x^2 + \\Delta y^2}$.',
        },
        steps: [
          {
            heading: 'Spot the Hypotenuse (c) First!',
            body: 'The hypotenuse $c$ is ALWAYS the longest side, sitting directly across from the $90^\\circ$ square corner.',
            mathTex: 'a^2 + b^2 = c^2',
            visualHint: 'Draw an arrow out of the 90° box—it points straight at c!',
          },
          {
            heading: 'Solve for a Missing Leg by Subtracting',
            body: 'If hypotenuse $c = 13$ and one leg $a = 5$, subtract squares: $b^2 = 13^2 - 5^2 = 169 - 25 = 144 \\implies b = 12$!',
            mathTex: 'b = \\sqrt{c^2 - a^2}',
            visualHint: 'Never add the hypotenuse square to a leg square!',
          },
        ],
        misconception: {
          myth: 'a + b = c (you can just add the two sides without squaring), OR c is always the unknown.',
          truth: 'Side lengths don’t add directly (3 + 4 = 7 ≠ 5)—their SQUARES add ($9 + 16 = 25$)!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'The Liquid-Pour Proof',
        realLifeSetting: 'Prism Water Table',
        summaryByDepth: {
          story:
            'Fill the $a^2$ square with cyan water and the $b^2$ square with gold water. Pull the gate—they pour seamlessly to fill the big $c^2$ square to the exact brim!',
          visual:
            'Area conservation in a 4-triangle frame rearrangement proves $a^2 + b^2 = c^2$ visually without words.',
          formal:
            'Both squares $(a+b)^2$ dissect into four congruent $(a,b,c)$ triangles plus either $a^2+b^2$ or $c^2$.',
        },
        steps: [
          {
            heading: 'Famous Whole-Number Triples',
            body: 'Carpenters love 3-4-5, 5-12-13, and 8-15-17 because all three sides are clean whole numbers!',
            mathTex: '3^2+4^2=5^2 \\quad|\\quad 5^2+12^2=13^2',
            visualHint: 'Double a 3-4-5 triangle to get 6-8-10!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'The Coordinate Distance Formula',
        realLifeSetting: 'GPS Navigation',
        summaryByDepth: {
          story:
            'Between ANY two map coordinates $(x_1, y_1)$ and $(x_2, y_2)$, draw a horizontal Run and vertical Rise—their hypotenuse is the exact GPS distance!',
          visual:
            'The Distance Formula is NOT a new formula to memorize—it is literally Pythagoras dressed in $(x, y)$ coordinates!',
          formal:
            '$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ is the $L^2$ Euclidean norm in $\\mathbb{R}^2$.',
        },
        keyFormulaTex: 'a^2 + b^2 = c^2 \\iff d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}',
        symbolGuide: [
          { symbol: 'a, b', meaning: 'Legs forming the 90° corner' },
          { symbol: 'c', meaning: 'Hypotenuse — longest side opposite 90°' },
        ],
        steps: [
          {
            heading: 'Test Any Triangle With the Converse',
            body: 'Is 6, 8, 10 a right triangle? $6^2 + 8^2 = 36 + 64 = 100 = 10^2$ → YES!',
            visualHint: 'If $a^2 + b^2 = c^2$, the corner MUST be $90^\\circ$!',
          },
        ],
      },
    ],
    labType: 'geometry-transform',
    labVariant: 'pythagorean',
    labIntro:
      'Resize right-triangle legs $a$ and $b$, then drag the "Liquid Proof Pour" slider to drain the cyan $a^2$ and gold $b^2$ squares right into the hypotenuse $c^2$ square!',
    discoveryQuests: [
      {
        id: 'g8-pyth-q1',
        prompt: 'Build the classic 3-4-5 right triangle ($a = 3, b = 4$) and verify $c = 5.00$!',
        hint: 'Set Leg a = 3 and Leg b = 4.',
        xpReward: 50,
      },
      {
        id: 'g8-pyth-q2',
        prompt: 'Slide the "Pour Water Proof" bar to 100% to pour $a^2 + b^2$ completely into $c^2$!',
        hint: 'Drag the Liquid Pour slider all the way to 100%.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g8-pyth-c1',
        type: 'numeric-input',
        title: 'Diagonal Park Shortcut',
        prompt:
          'A rectangular field is 6 meters wide and 8 meters long. How many meters long is the diagonal path straight across from corner to corner?',
        mathTex: 'c = \\sqrt{6^2 + 8^2} = ?',
        answer: 10,
        unit: 'm',
        hints: [
          '6² = 36 and 8² = 64.',
          '36 + 64 = 100. What number squared is 100?',
        ],
        explanation: 'c = √(36 + 64) = √100 = 10 meters.',
      },
      {
        id: 'g8-pyth-c2',
        type: 'numeric-input',
        title: 'Ladder Against the Wall',
        prompt:
          'A 13-foot ladder leans against a wall with its base 5 feet out from the wall. How many feet high up the wall does the ladder reach?',
        mathTex: '5^2 + h^2 = 13^2',
        answer: 12,
        unit: 'ft',
        hints: [
          'The ladder (13 ft) is the HYPOTENUSE c, not a leg!',
          'h² = 13² - 5² = 169 - 25 = 144.',
        ],
        explanation: 'h = √(169 - 25) = √144 = 12 feet.',
      },
      {
        id: 'g8-pyth-c3',
        type: 'scenario-choice',
        title: 'Carpenter’s Square Check',
        prompt: 'Which set of three board lengths forms an exact 90° right triangle?',
        options: [
          { label: '5, 12, 13', feedback: 'Yes! 5² + 12² = 25 + 144 = 169 = 13²!' },
          { label: '4, 5, 6', feedback: '4² + 5² = 16 + 25 = 41, while 6² = 36—not equal!' },
          { label: '3, 4, 7', feedback: '3 + 4 = 7 cannot even close into a triangle, let alone a right triangle!' },
          { label: '6, 7, 10', feedback: '36 + 49 = 85 ≠ 100.' },
        ],
        correctIndex: 0,
        hints: [
          'Square the two shorter sides and see if they sum to the longest side squared.',
          'Test 5² + 12² vs. 13².',
        ],
      },
    ],
    mapCoord: { col: 10, row: 2 },
  },
  {
    id: 'g8-transformations',
    title: 'Transformations & Similarity',
    shortTitle: 'Transformations',
    gradeLabel: 'Grade 8',
    gradeOrder: 10,
    realmId: 'prism-spire',
    stageId: 'pattern-navigators',
    strand: 'geometry-spatial',
    tagline: 'Slides, flips, and spins keep shapes congruent; zoom scaling creates similar figures!',
    realWorldHook: '2D/3D video game sprites, camera zoom, and robotic arm rotations.',
    prerequisites: ['g4-angles-lines', 'g6-integers-negatives'],
    crossLinks: [
      {
        targetId: 'g11-complex-vectors',
        label: 'Transformations Become 2×2 Matrices',
        explanation: 'Rotating by $90^\\circ$ or scaling by $k$ writes compactly as matrix multiplication in Linear Algebra!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Game Sprite Motion Engine',
        realLifeSetting: '2D Game Engine',
        summaryByDepth: {
          story:
            'In a video game, sliding a spaceship (Translate), flipping it across a mirror (Reflect), or turning it (Rotate) leaves its size 100% identical (Congruent). Zooming its scale slider (Dilate) stretches or shrinks it (Similar)!',
          visual:
            'Rigid motions (Translation, Reflection, Rotation) preserve lengths and angles; Dilation preserves angles while scaling all lengths by $k$.',
          formal:
            'Euclidean isometries preserve $d(T(P), T(Q)) = d(P, Q)$ (congruence $\\cong$); similarities compose isometries with homothety $(x,y) \\mapsto (kx, ky)$ ($\\sim$).',
        },
        steps: [
          {
            heading: 'Translation Slides Coordinates',
            body: 'Move 4 right and 2 down: $(x, y) \\mapsto (x + 4, y - 2)$.',
            mathTex: '(x,y) \\mapsto (x + \\Delta x, y + \\Delta y)',
            visualHint: 'Just add to x and y—every point rides the exact same arrow!',
          },
          {
            heading: 'Reflection Flips the Opposite Axis',
            body: 'Flip over the x-axis (horizon mirror): $x$ stays put, $y$ flips sign → $(x, -y)$! Flip over y-axis → $(-x, y)$!',
            mathTex: '\\text{Reflect X: }(x,y)\\mapsto(x,-y)',
            visualHint: 'Jumping over the horizontal river flips your up/down coordinate (y)!',
          },
        ],
        misconception: {
          myth: 'Reflecting across the x-axis flips the x-coordinate sign.',
          truth: 'Crossing the horizontal x-axis takes you from above (+y) to below (-y), so the Y coordinate flips!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Zoom Dilation & Angle Preservation',
        realLifeSetting: 'Photo Editor',
        summaryByDepth: {
          story:
            'Zoom a triangle by $k = 2$: every side doubles, yet every corner angle stays untouched!',
          visual:
            'Comparing the glowing transformed polygon against its ghost original reveals congruent vs. similar transformations immediately.',
          formal:
            'AA Triangle Similarity follows because dilations preserve angle measures while scaling side lengths uniformly by $k$.',
        },
        steps: [
          {
            heading: 'Rotate 90° Counter-Clockwise',
            body: 'Turning $(x, y)$ by $90^\\circ$ CCW maps $(3, 1) \\mapsto (-1, 3)$—coordinates swap and x turns negative!',
            mathTex: 'R_{90^\\circ}(x,y) = (-y, x)',
            visualHint: 'Track where $(1, 0)$ lands: straight up at $(0, 1)$!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Congruence vs. Similarity',
        realLifeSetting: 'CAD Blueprint',
        summaryByDepth: {
          story:
            'Congruent = identical twin (same shape AND same size). Similar = scale model (same shape, scaled size)!',
          visual:
            'Congruence means $k = 1$; Similarity allows any $k > 0$.',
          formal:
            'Rigid motions form the Euclidean group $E(2)$; adding dilations yields the similarity group.',
        },
        keyFormulaTex: 'T(x,y)=(x+a,y+b), \\quad D_k(x,y)=(kx,ky)',
        symbolGuide: [
          { symbol: '\\cong', meaning: 'Congruent — exact same shape and size' },
          { symbol: '\\sim', meaning: 'Similar — same angles, sides scaled by factor k' },
        ],
        steps: [
          {
            heading: 'Perimeter Scales by k, Area by k²',
            body: 'Dilating a shape by $k = 3$ makes sides $3\\times$ longer and area $3^2 = 9\\times$ larger!',
            visualHint: 'Two dimensions scale together: $k \\times k = k^2$.',
          },
        ],
      },
    ],
    labType: 'geometry-transform',
    labVariant: 'transformations',
    labIntro:
      'Command a 2D Coordinate Polygon over its ghost original! Apply Translations, Rotations, Axis Reflections, and Scale Dilations live.',
    discoveryQuests: [
      {
        id: 'g8-trans-q1',
        prompt: 'Reflect the polygon across the X-axis and verify that every vertex $(x, y)$ flips to $(x, -y)$!',
        hint: 'Click the "Reflect X-Axis" toggle button.',
        xpReward: 50,
      },
      {
        id: 'g8-trans-q2',
        prompt: 'Rotate by 90° AND dilate by scale $k = 1.5$ to create a rotated Similar triangle!',
        hint: 'Set Rotation = 90° and Scale k = 1.5.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g8-trans-c1',
        type: 'scenario-choice',
        title: 'Cross the Horizontal Mirror',
        prompt: 'A point at $(4, 3)$ is reflected across the horizontal X-AXIS. Where does it land?',
        options: [
          { label: '(4, -3)', feedback: 'Correct! Crossing the horizontal x-axis keeps x = 4 and flips y to -3.' },
          { label: '(-4, 3)', feedback: '(-4, 3) is a reflection across the vertical Y-axis!' },
          { label: '(-4, -3)', feedback: 'Flipping both signs is a 180° rotation around the origin.' },
          { label: '(3, 4)', feedback: 'Swapping x and y reflects across the diagonal line y = x.' },
        ],
        correctIndex: 0,
        hints: [
          'Picture point (4, 3) above the horizontal x-axis.',
          'Fold the paper along the x-axis—it drops 3 units BELOW at the same x = 4!',
        ],
      },
      {
        id: 'g8-trans-c2',
        type: 'numeric-input',
        title: 'Translate a Drone',
        prompt:
          'A drone starts at $(2, 5)$ and translates 6 units right and 3 units down. What is its new X-coordinate?',
        answer: 8,
        hints: [
          'Moving right adds to the X-coordinate.',
          '2 + 6 = ?',
        ],
        explanation: '(2 + 6, 5 - 3) = (8, 2), so the new x-coordinate is 8.',
      },
      {
        id: 'g8-trans-c3',
        type: 'scenario-choice',
        title: 'Dilation & Corner Angles',
        prompt:
          'A triangle with angles $30^\\circ, 60^\\circ, 90^\\circ$ is dilated by scale factor $k = 3$. What are the angles of the bigger triangle?',
        options: [
          { label: 'Still 30°, 60°, 90°', feedback: 'Yes! Dilations scale side lengths by 3× while preserving every angle untouched!' },
          { label: '90°, 180°, 270°', feedback: 'Wait—a triangle’s angles ALWAYS sum to 180°, never 540°!' },
          { label: '10°, 20°, 30°', feedback: 'Angles stay invariant under zoom scaling!' },
          { label: '60°, 60°, 60°', feedback: 'Dilation keeps the triangle’s shape identical, not turning it equilateral.' },
        ],
        correctIndex: 0,
        hints: [
          'Does zooming in on a photo change the square corners of a building?',
          'Similar shapes have identical angles.',
        ],
      },
    ],
    mapCoord: { col: 10, row: 3 },
  },
  {
    id: 'g8-exponents-scientific',
    title: 'Exponents & Scientific Notation',
    shortTitle: 'Exponents & Sci.',
    gradeLabel: 'Grade 8',
    gradeOrder: 10,
    realmId: 'prism-spire',
    stageId: 'pattern-navigators',
    strand: 'number-operations',
    tagline: 'Exponents repeat multiplication—and shrinking powers reveal why x⁰ = 1 and x⁻² = 1/x²!',
    realWorldHook: 'Distance to stars (4.2 × 10¹⁶ m), virus sizes (10⁻⁷ m), and viral doubling.',
    prerequisites: ['g4-multi-digit-ops', 'g5-decimals-place', 'g6-integers-negatives'],
    crossLinks: [
      {
        targetId: 'g11-exp-log',
        label: 'Exponent Laws Reverse Into Logarithms',
        explanation: 'Seeing $10^a \\cdot 10^b = 10^{a+b}$ explains why $\\log(AB) = \\log A + \\log B$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Cosmic Zoom Ladder',
        realLifeSetting: 'Observatory Telescope',
        summaryByDepth: {
          story:
            'Writing 150,000,000,000 meters to the Sun is exhausting! Scientific notation writes $1.5 \\times 10^{11}$ m—one neat number from 1 to 10 times a power of 10!',
          visual:
            'Every step down an exponent ladder divides by the base: $2^3=8 \\to 2^2=4 \\to 2^1=2 \\to 2^0=1 \\to 2^{-1}=\\frac{1}{2} \\to 2^{-2}=\\frac{1}{4}$.',
          formal:
            'Exponent laws $a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$, and $a^{-n} = 1/a^n$ ($a \\neq 0$) extend integer exponents consistently to $\\mathbb{Z}$.',
        },
        steps: [
          {
            heading: 'Why 5⁰ = 1 (Not 0!)',
            body: 'Follow the pattern dividing by 5: $5^3=125 \\xrightarrow{\\div 5} 5^2=25 \\xrightarrow{\\div 5} 5^1=5 \\xrightarrow{\\div 5} 5^0=1$!',
            mathTex: '5^1 \\div 5 = 5^0 = 1',
            visualHint: 'Dividing a number by itself always lands on 1!',
          },
          {
            heading: 'Negative Exponents Mean Fractions, Not Negatives!',
            body: 'Keep dividing by 5 past $5^0 = 1$: $5^{-1} = 1/5$, and $5^{-2} = 1/25$! It is still positive—just tiny!',
            mathTex: '5^{-2} = \\frac{1}{5^2} = \\frac{1}{25}',
            visualHint: 'Negative exponent = "move across the fraction bar"!',
          },
        ],
        misconception: {
          myth: '2⁻³ means -8 (negative) or 5⁰ means 0.',
          truth: 'Negative exponents mean RECIPROCAL ($1/2^3 = 1/8$), and zero exponents equal the multiplicative identity $1$!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Doubling Paper vs. Linear Steps',
        realLifeSetting: 'Folding Challenge',
        summaryByDepth: {
          story:
            'Linear adds +2 each step (2, 4, 6, 8...). Exponential DOUBLES ×2 each step (2, 4, 8, 16, 32...)—it explodes upward past any straight line!',
          visual:
            'Comparing $2x$ vs. $2^x$ on a live graph reveals the jaw-dropping speed of exponential growth.',
          formal:
            'Exponential functions $b^x$ ($b>1$) eventually dominate every polynomial $x^k$.',
        },
        steps: [
          {
            heading: 'Add Exponents When Multiplying Same Base',
            body: '$(x^3)(x^2) = (x\\cdot x\\cdot x)(x\\cdot x) = x^5$—count all the $x$ factors!',
            mathTex: 'x^3 \\cdot x^2 = x^{3+2} = x^5',
            visualHint: 'Write them out once and you’ll never multiply 3×2 by mistake!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Scientific Notation Format',
        realLifeSetting: 'Astrophysics Desk',
        summaryByDepth: {
          story:
            'Always keep ONE non-zero digit before the decimal point: $3.2 \\times 10^5$, never $32 \\times 10^4$.',
          visual:
            'Positive exponent ($10^{+6}$) = giant number (million); Negative exponent ($10^{-6}$) = microscopic number (millionth).',
          formal:
            'Normalized scientific notation writes $m \\times 10^n$ with $1 \\le |m| < 10$ and $n \\in \\mathbb{Z}$.',
        },
        keyFormulaTex: 'a^m \\cdot a^n = a^{m+n}, \\quad (a^m)^n = a^{mn}, \\quad a^{-n} = \\frac{1}{a^n}',
        symbolGuide: [
          { symbol: 'a^0', meaning: 'Any non-zero base to the 0 power equals 1' },
          { symbol: '10^{-n}', meaning: 'Microscopic decimal 1 / 10ⁿ' },
        ],
        steps: [
          {
            heading: 'Multiply Scientific Numbers Fast',
            body: '$(2 \\times 10^4)(3 \\times 10^5) = (2\\times 3) \\times 10^{4+5} = 6 \\times 10^9$!',
            mathTex: '(2 \\times 10^4)(3 \\times 10^5) = 6 \\times 10^9',
            visualHint: 'Multiply front numbers, ADD exponents of 10!',
          },
        ],
      },
    ],
    labType: 'function-graph',
    labVariant: 'exponents',
    labIntro:
      'Compare Exponential $a \\cdot b^x$ vs. Linear growth on the live Graph, and ride the Powers-of-10 Cosmic Zoom slider from Atoms ($10^{-10}$ m) to Galaxies ($10^{21}$ m)!',
    discoveryQuests: [
      {
        id: 'g8-exp-q1',
        prompt: 'Set base $b = 2$ and watch $2^x$ overtake the linear line $y = 4x$ past $x = 4$!',
        hint: 'Slide Base b to 2.0 and inspect the graph crossing.',
        xpReward: 50,
      },
      {
        id: 'g8-exp-q2',
        prompt: 'Slide the Powers-of-10 Cosmic Explorer down into negative exponents ($10^{-6}$ or lower) to explore microscopic scales!',
        hint: 'Drag the Cosmic Power slider below -5.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g8-exp-c1',
        type: 'scenario-choice',
        title: 'Negative Exponent Truth',
        prompt: 'What is the true value of $2^{-3}$?',
        options: [
          { label: '1/8', feedback: 'Yes! $2^{-3} = 1 / 2^3 = 1/8$. Negative exponents flip to reciprocals!' },
          { label: '-8', feedback: 'Common trap! A negative exponent does NOT make the answer negative—it puts $2^3$ in the denominator!' },
          { label: '-6', feedback: 'Exponents mean repeated multiplication, not 2 × -3.' },
          { label: '0', feedback: 'Powers of 2 approach 0 as exponents get super negative, never reaching 0!' },
        ],
        correctIndex: 0,
        hints: [
          'Follow the pattern dividing by 2: $2^1=2, 2^0=1, 2^{-1}=1/2, 2^{-2}=1/4...$',
          '$2^{-3} = 1 / (2 \\times 2 \\times 2)$.',
        ],
      },
      {
        id: 'g8-exp-c2',
        type: 'numeric-input',
        title: 'Exponent Ladder Sum',
        prompt: 'What is $7^0 + 3^2$?',
        mathTex: '7^0 + 3^2 = ?',
        answer: 10,
        hints: [
          'Remember any non-zero number to the 0 power is 1: 7⁰ = 1.',
          '3² = 9, so 1 + 9 = ?',
        ],
        explanation: '7⁰ = 1 and 3² = 9, so 1 + 9 = 10.',
      },
      {
        id: 'g8-exp-c3',
        type: 'numeric-input',
        title: 'Combine the Powers',
        prompt: 'When you simplify $10^4 \\cdot 10^5 = 10^n$, what is the exponent $n$?',
        answer: 9,
        hints: [
          'When multiplying matching bases, ADD the exponents.',
          '4 + 5 = ?',
        ],
        explanation: '10⁴ · 10⁵ = 10⁴⁺⁵ = 10⁹, so n = 9.',
      },
    ],
    mapCoord: { col: 10, row: 0 },
  },
  {
    id: 'g9-polynomials-factoring',
    title: 'Polynomials & Factoring',
    shortTitle: 'Polynomials',
    gradeLabel: 'Grade 9',
    gradeOrder: 11,
    realmId: 'prism-spire',
    stageId: 'abstract-architects',
    strand: 'algebra-functions',
    tagline: 'Multiplying binomials builds an area rectangle; factoring discovers its length and width!',
    realWorldHook: 'Designing box dimensions from area formulas and simplifying physics energy terms.',
    prerequisites: ['g4-multi-digit-ops', 'g6-expressions-variables', 'g8-exponents-scientific'],
    crossLinks: [
      {
        targetId: 'g4-multi-digit-ops',
        label: 'Same 4-Room Box as 24 × 16!',
        explanation: 'Expanding $(x + 4)(x + 6)$ uses the exact same 4-room rectangle geometry as $24 \\times 16$!',
      },
      {
        targetId: 'g9-quadratics',
        label: 'Factoring Finds Parabola Roots Instantly',
        explanation: 'Factoring $x^2 + 5x + 6 = (x+2)(x+3)$ immediately reveals where the parabola hits zero ($x=-2, -3$)!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Expanding a Garden Patio',
        realLifeSetting: 'Landscape Architecture',
        summaryByDepth: {
          story:
            'A square patio of side $x$ gets widened by $+3$ meters on one side and $+2$ meters on the other: $(x+3)(x+2)$. Looking at the 4 tiles gives $x^2 + 3x + 2x + 6 = x^2 + 5x + 6$!',
          visual:
            'Algebra Tiles ($x^2$ big square, $x$ bars, $1$ unit squares) turn polynomial multiplication and factoring into literal puzzle assembly!',
          formal:
            'In the polynomial ring $\\mathbb{R}[x]$, $(x+a)(x+b) = x^2 + (a+b)x + ab$; factoring reverses expansion via Vieta’s sum-product relations.',
        },
        steps: [
          {
            heading: 'Beware the Missing Middle Term!',
            body: '$(x + 3)^2$ is a square of side $(x+3)$: it holds $x^2$, TWO $3x$ strips, and $9$ corner tiles → $x^2 + 6x + 9$!',
            mathTex: '(x + 3)^2 = x^2 + 6x + 9 \\neq x^2 + 9',
            visualHint: 'Never forget the two side-strips in the square!',
          },
          {
            heading: 'Factoring = Reverse Puzzle',
            body: 'To factor $x^2 + 7x + 12$, ask: which two numbers MULTIPLY to $12$ and ADD to $7$? $3$ and $4$! So $(x+3)(x+4)$!',
            mathTex: 'x^2 + 7x + 12 = (x + 3)(x + 4)',
            visualHint: 'Build a rectangle from 1 $x^2$, 7 $x$-bars, and 12 unit tiles—read its edges!',
          },
        ],
        misconception: {
          myth: '(x + 4)² equals x² + 16.',
          truth: 'Draw the square! Along with x² and 16, there are two 4x side strips making 8x in the middle: x² + 8x + 16!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Algebra Tile Rectangle Builder',
        realLifeSetting: 'Prism Tile Table',
        summaryByDepth: {
          story:
            'Snap one $x^2$ tile, five $x$ rods, and six unit squares into a crisp rectangle—the top edge reads $(x+3)$ and the side reads $(x+2)$!',
          visual:
            'Visualizing $(x+a)(x+b)$ makes Difference of Squares $(x+a)(x-a) = x^2 - a^2$ obvious because $+ax$ and $-ax$ cancel out!',
          formal:
            'Zero-sum middle cancellation $(x+a)(x-a) = x^2 - a^2$ yields symmetric factorization of square differences.',
        },
        steps: [
          {
            heading: 'Difference of Squares Magic',
            body: '$x^2 - 25$ factors straight into $(x + 5)(x - 5)$ because $+5x$ and $-5x$ annihilate!',
            mathTex: 'x^2 - 25 = (x + 5)(x - 5)',
            visualHint: 'Two squares subtracted = sum times difference!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Zero Product Property',
        realLifeSetting: 'Equation Vault',
        summaryByDepth: {
          story:
            'If two mystery numbers multiply to ZERO, at least one of them MUST be zero!',
          visual:
            'Once factored as $(x-2)(x+5) = 0$, either $x - 2 = 0$ ($x = 2$) or $x + 5 = 0$ ($x = -5$).',
          formal:
            '$\\mathbb{R}$ is an integral domain: $AB = 0 \\iff A = 0 \\lor B = 0$.',
        },
        keyFormulaTex: '(x+a)(x+b) = x^2 + (a+b)x + ab',
        symbolGuide: [
          { symbol: 'a+b', meaning: 'Middle x-coefficient (sum of the two numbers)' },
          { symbol: 'a \\cdot b', meaning: 'Constant corner term (product of the two numbers)' },
        ],
        steps: [
          {
            heading: 'Pull Out the GCF First!',
            body: 'Always check for a common factor first: $2x^2 + 6x = 2x(x + 3)$.',
            visualHint: 'Factor out shared multipliers before anything else.',
          },
        ],
      },
    ],
    labType: 'area-array',
    labVariant: 'algebra-tiles',
    labIntro:
      'Construct $(x + a)(x + b)$ using interactive Algebra Tiles! Color-coded $x^2$, $x$-rods, and unit squares snap together to reveal the expanded polynomial live.',
    discoveryQuests: [
      {
        id: 'g9-poly-q1',
        prompt: 'Build the rectangle $(x + 3)(x + 4)$ and verify it forms $x^2 + 7x + 12$!',
        hint: 'Set a = 3 and b = 4 in the Algebra Tile Builder.',
        xpReward: 55,
      },
      {
        id: 'g9-poly-q2',
        prompt: 'Build a perfect square $(x + a)(x + a)$ with $a \\ge 2$ and observe the two equal $ax$ strips!',
        hint: 'Match a = b (for instance, a = 3 and b = 3).',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g9-poly-c1',
        type: 'scenario-choice',
        title: 'Expand the Square Patio',
        prompt: 'What is the true expansion of $(x + 5)^2$?',
        options: [
          { label: 'x² + 10x + 25', feedback: 'Spot on! (x+5)(x+5) has x², two 5x strips (10x), and 25!' },
          { label: 'x² + 25', feedback: 'Don’t forget the two 5x side rectangles inside the square!' },
          { label: 'x² + 5x + 25', feedback: 'There are TWO 5x strips (top-right and bottom-left), so 5x + 5x = 10x.' },
          { label: '2x + 10', feedback: 'Squaring multiplies (x+5) by (x+5), not by 2!' },
        ],
        correctIndex: 0,
        hints: [
          'Write $(x + 5)(x + 5)$ and draw all 4 rooms of the box.',
          'x² + 5x + 5x + 25 = ?',
        ],
      },
      {
        id: 'g9-poly-c2',
        type: 'numeric-input',
        title: 'Find the Missing Factor',
        prompt:
          'When you factor $x^2 + 9x + 20$ into $(x + 4)(x + k)$, what is $k$?',
        mathTex: 'x^2 + 9x + 20 = (x + 4)(x + ?)',
        answer: 5,
        hints: [
          'We need a number that multiplies with 4 to give 20 AND adds with 4 to give 9.',
          '20 ÷ 4 = ?',
        ],
        explanation: '4 × 5 = 20 and 4 + 5 = 9, so k = 5.',
      },
      {
        id: 'g9-poly-c3',
        type: 'scenario-choice',
        title: 'Zero Product Detective',
        prompt: 'What are ALL solutions to $(x - 3)(x + 7) = 0$?',
        options: [
          { label: 'x = 3 and x = -7', feedback: 'Yes! Plugging 3 makes the first factor 0; plugging -7 makes the second factor 0.' },
          { label: 'x = -3 and x = 7', feedback: 'Signs flipped! Check: (-3) - 3 = -6 ≠ 0.' },
          { label: 'Only x = 3', feedback: 'Don’t forget the second parenthesis! x = -7 also turns the product to 0.' },
          { label: 'x = 21', feedback: 'Each factor can independently equal 0.' },
        ],
        correctIndex: 0,
        hints: [
          'Set each factor equal to zero: x - 3 = 0 and x + 7 = 0.',
          'Solve both mini-equations!',
        ],
      },
    ],
    mapCoord: { col: 11, row: 0 },
  },
  {
    id: 'g9-quadratics',
    title: 'Quadratic Functions & Parabolas',
    shortTitle: 'Quadratics',
    gradeLabel: 'Grade 9',
    gradeOrder: 11,
    realmId: 'prism-spire',
    stageId: 'abstract-architects',
    strand: 'algebra-functions',
    tagline: 'Gravity, catapults, and satellite dishes all trace symmetric U-shaped parabolas!',
    realWorldHook: 'Rocket trajectories, bridge suspension cables, and parabolic headlights.',
    prerequisites: ['g8-slope-linear', 'g9-polynomials-factoring'],
    crossLinks: [
      {
        targetId: 'g12-conic-sections',
        label: 'Every Parabola Is a Slice of a 3D Cone!',
        explanation: 'Tilt a laser plane parallel to a 3D cone’s slant edge and out pops $y = ax^2$!',
      },
      {
        targetId: 'g12-derivatives',
        label: 'Parabola Peak Has Slope Zero!',
        explanation: 'The vertex where a rocket stops rising and turns downward is literally where derivative $f\'(x) = 0$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Water Fountain & Rocket Arc',
        realLifeSetting: 'Prism Launchpad',
        summaryByDepth: {
          story:
            'Launch a water rocket upward! Gravity bends its path into a smooth symmetric arch called a Parabola. At the exact peak (Vertex), it climbs 0 m/s for an instant before diving back down!',
          visual:
            'Three forms highlight three superpowers: Vertex form $a(x-h)^2+k$ gives the peak $(h,k)$; Factored form gives the ground hits (roots); Standard form gives launch height ($c$).',
          formal:
            'Quadratic functions $f(x) = ax^2 + bx + c$ ($a \\neq 0$) exhibit constant second differences $2a$ and roots $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.',
        },
        steps: [
          {
            heading: 'What Controls Up vs. Down?',
            body: 'If $a > 0$, the parabola opens UP like a happy cup (minimum at vertex). If $a < 0$ (like gravity $-4.9t^2$), it opens DOWN like an arch (maximum peak)!',
            mathTex: 'a > 0 \\implies \\cup \\quad|\\quad a < 0 \\implies \\cap',
            visualHint: 'Positive a smiles upward; negative a arcs like a frown/rainbow!',
          },
          {
            heading: 'Discriminant Counts the Ground Hits',
            body: 'Look inside the square root $\\Delta = b^2 - 4ac$: Positive $\\Delta$ → 2 x-intercepts; Zero $\\Delta$ → 1 touch; Negative $\\Delta$ → hovers without touching!',
            mathTex: '\\Delta = b^2 - 4ac',
            visualHint: 'Can a rocket miss the x-axis completely? Yes, if its U-shape stays above the ground!',
          },
        ],
        misconception: {
          myth: 'In vertex form y = (x - 3)² + 5, the vertex is at (-3, 5).',
          truth: 'Inside $(x - h)^2$, $h = +3$ makes the squared term zero! So the vertex sits at $(+3, +5)$!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Symmetry & Second Differences',
        realLifeSetting: 'Trajectory Lab',
        summaryByDepth: {
          story:
            'Every parabola has an invisible mirror line straight through its vertex! If one root is at $x = 1$ and the vertex is at $x = 3$, the twin root MUST sit at $x = 5$!',
          visual:
            'Mirror symmetry guarantees the vertex x-coordinate is always the exact midpoint of the two roots: $h = \\frac{r_1 + r_2}{2}$.',
          formal:
            'Axis of symmetry $x = -b/(2a)$ averages the quadratic roots $\\frac{-b+\\sqrt{\\Delta}}{2a}$ and $\\frac{-b-\\sqrt{\\Delta}}{2a}$.',
        },
        steps: [
          {
            heading: '1, 3, 5, 7 Odd-Step Growth',
            body: 'Look at $y = x^2$: $0, 1, 4, 9, 16$. The gaps are $+1, +3, +5, +7$—the second differences stay locked at $+2$!',
            mathTex: '\\Delta^2(x^2) = 2',
            visualHint: 'Linear has constant 1st jumps; Quadratic has constant 2nd jumps!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Completing the Square → Quadratic Formula',
        realLifeSetting: 'Formula Forge',
        summaryByDepth: {
          story:
            'Completing the square turns any $x^2 + bx$ into a neat geometric square, unlocking the universal Quadratic Formula that solves EVERY quadratic!',
          visual:
            'When factoring gets messy or irrational, the Quadratic Formula delivers exact roots every time.',
          formal:
            'Dividing $ax^2+bx+c=0$ by $a$ and completing $(x + \\frac{b}{2a})^2 = \\frac{b^2-4ac}{4a^2}$ yields the Quadratic Formula.',
        },
        keyFormulaTex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\qquad y = a(x - h)^2 + k',
        symbolGuide: [
          { symbol: '(h, k)', meaning: 'Vertex (highest peak or lowest valley)' },
          { symbol: 'b^2-4ac', meaning: 'Discriminant — tells if there are 2, 1, or 0 real roots' },
        ],
        steps: [
          {
            heading: 'Pick Your Strategy Order',
            body: '1. Factoring (fastest if clean) → 2. Vertex/Square Root → 3. Quadratic Formula (works on everything!).',
            visualHint: 'Check if it factors cleanly first before launching the full formula.',
          },
        ],
      },
    ],
    labType: 'function-graph',
    labVariant: 'quadratic',
    labIntro:
      'Launch parabolic trajectories with $y = a(x - h)^2 + k$! Adjust curvature $a$ and vertex $(h, k)$ to watch roots, axis of symmetry, and discriminant $\\Delta$ update live.',
    discoveryQuests: [
      {
        id: 'g9-quad-q1',
        prompt: 'Create a downward rocket arch ($a < 0$) that peaks at $(h, k) = (2, 4)$ and crosses the x-axis twice!',
        hint: 'Set a = -1, h = 2, k = 4.',
        xpReward: 55,
      },
      {
        id: 'g9-quad-q2',
        prompt: 'Adjust $k = 0$ (while $a \\neq 0$) so the parabola touches the x-axis at EXACTLY ONE double root ($\Delta = 0$)!',
        hint: 'Set k = 0 so the vertex sits right on the x-axis.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g9-quad-c1',
        type: 'scenario-choice',
        title: 'Vertex Form Detective',
        prompt: 'Where is the vertex (turning point) of $y = 2(x - 4)^2 + 3$?',
        options: [
          { label: '(4, 3)', feedback: 'Yes! x = 4 makes (x - 4) equal 0, leaving y = 3!' },
          { label: '(-4, 3)', feedback: 'Check: plugging x = -4 gives (-8)² = 64, not 0! The sign inside flips: (h, k) = (4, 3).' },
          { label: '(4, -3)', feedback: 'Only the h inside (x - h)² subtracts; +3 outside stays +3.' },
          { label: '(2, 3)', feedback: '2 is the vertical stretch factor a, not the x-coordinate of the vertex!' },
        ],
        correctIndex: 0,
        hints: [
          'What x value makes (x - 4) equal zero?',
          'Match y = a(x - h)² + k to read (h, k).',
        ],
      },
      {
        id: 'g9-quad-c2',
        type: 'numeric-input',
        title: 'Symmetry Twin Root',
        prompt:
          'A parabola’s axis of symmetry is $x = 5$, and one x-intercept is at $x = 2$. At what $x$ is the other x-intercept?',
        answer: 8,
        hints: [
          'The vertex at x = 5 sits halfway between both roots.',
          '2 is 3 units left of 5, so go 3 units right of 5!',
        ],
        explanation: 'Mirroring x = 2 across x = 5 lands at 5 + (5 - 2) = 8.',
      },
      {
        id: 'g9-quad-c3',
        type: 'numeric-input',
        title: 'Discriminant Check',
        prompt: 'For $y = x^2 - 6x + 9$, compute the discriminant $\\Delta = b^2 - 4ac$.',
        mathTex: '(-6)^2 - 4(1)(9) = ?',
        answer: 0,
        hints: [
          'Here a = 1, b = -6, c = 9.',
          '(-6)² = 36 and 4(1)(9) = 36.',
        ],
        explanation: '36 - 36 = 0, which means (x - 3)² = 0 has exactly 1 repeated root at x = 3!',
      },
    ],
    mapCoord: { col: 11, row: 2 },
  },
];
