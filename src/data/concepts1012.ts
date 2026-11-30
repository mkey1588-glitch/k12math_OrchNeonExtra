import { ConceptNode } from '../types/curriculum';

export const CONCEPTS_1012: ConceptNode[] = [
  {
    id: 'g10-trig-right-triangle',
    title: 'Right-Triangle Trigonometry',
    shortTitle: 'Right Trig',
    gradeLabel: 'Grade 10',
    gradeOrder: 12,
    realmId: 'horizon-citadel',
    stageId: 'abstract-architects',
    strand: 'geometry-spatial',
    tagline: 'Any right triangle with angle θ locks its side ratios forever—letting us measure mountains without climbing them!',
    realWorldHook: 'Measuring redwood trees, surveying cliffs, and landing aircraft glide paths.',
    prerequisites: ['g8-pythagorean', 'g8-transformations', 'g6-ratios-rates'],
    crossLinks: [
      {
        targetId: 'g11-unit-circle-waves',
        label: 'Right Triangles Spin Into Circular Waves',
        explanation: 'Embedding a right triangle inside a radius-1 circle extends sine and cosine to ALL angles!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Mountain Clinometer',
        realLifeSetting: 'Horizon Peak Survey',
        summaryByDepth: {
          story:
            'Stand 100 meters from a cliff base and sight the summit at $35^\\circ$. Because ALL $35^\\circ$ right triangles are similar zoomed copies, $\\tan(35^\\circ) \\approx 0.70$ instantly reveals the cliff is $100 \\times 0.70 = 70$ meters tall!',
          visual:
            'SOH–CAH–TOA labels the three sides relative to angle $\\theta$: Opposite (across), Adjacent (touching leg), Hypotenuse (across from $90^\\circ$).',
          formal:
            'AA similarity makes $\\sin\\theta = \\frac{\\text{Opp}}{\\text{Hyp}}$, $\\cos\\theta = \\frac{\\text{Adj}}{\\text{Hyp}}$, and $\\tan\\theta = \\frac{\\text{Opp}}{\\text{Adj}}$ scale-invariant functions of $\\theta \\in (0^\\circ, 90^\\circ)$.',
        },
        steps: [
          {
            heading: 'Label Opp, Adj, Hyp From θ’s Viewpoint',
            body: 'Walk across the triangle from $\\theta$ to find Opposite; the leg next to $\\theta$ is Adjacent; the longest slant across from $90^\\circ$ is Hypotenuse.',
            mathTex: '\\sin\\theta = \\frac{O}{H}, \\quad \\cos\\theta = \\frac{A}{H}, \\quad \\tan\\theta = \\frac{O}{A}',
            visualHint: 'Switch angles and Opp & Adj trade places—only Hypotenuse stays put!',
          },
          {
            heading: 'Inverse Trig Finds Missing Angles',
            body: 'Know two sides and want the angle? Use $\\sin^{-1}$, $\\cos^{-1}$, or $\\tan^{-1}$!',
            mathTex: '\\theta = \\tan^{-1}\\!\\left(\\frac{\\text{Opp}}{\\text{Adj}}\\right)',
            visualHint: 'Regular trig: Angle → Ratio. Inverse trig: Ratio → Angle!',
          },
        ],
        misconception: {
          myth: 'sin(θ) means "sin multiplied by θ", or making a triangle bigger increases sin(30°).',
          truth: 'sin(θ) is a FUNCTION ratio! Doubling every side of a 30°-60°-90° triangle keeps Opp/Hyp locked at 0.50 forever!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Special Triangles 30-60-90 & 45-45-90',
        realLifeSetting: 'Drafting Set Squares',
        summaryByDepth: {
          story:
            'Cut a square diagonally to get 45-45-90 ($1 : 1 : \\sqrt{2}$). Cut an equilateral triangle in half to get 30-60-90 ($1 : \\sqrt{3} : 2$)!',
          visual:
            'Just two elementary cuts give exact trig values $\\sin 30^\\circ = 1/2$, $\\cos 45^\\circ = \\sqrt{2}/2$, $\\tan 45^\\circ = 1$.',
          formal:
            'Exact algebraic values at $\\pi/6, \\pi/4, \\pi/3$ anchor all trigonometric computations without calculators.',
        },
        steps: [
          {
            heading: 'Half an Equilateral Triangle',
            body: 'If hypotenuse = 2 and short side = 1, Pythagoras gives height $= \\sqrt{2^2 - 1^2} = \\sqrt{3}$!',
            mathTex: '\\sin 30^\\circ = \\frac{1}{2}, \\qquad \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}',
            visualHint: 'Always remember the equilateral triangle split in half!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Complementary Co-Functions',
        realLifeSetting: 'Navigation Blueprint',
        summaryByDepth: {
          story:
            'One acute angle’s Opposite is the OTHER acute angle’s Adjacent! That’s why $\\sin(30^\\circ) = \\cos(60^\\circ)$—Co-sine literally means "complement’s sine"!',
          visual:
            'Whenever $\\alpha + \\beta = 90^\\circ$, $\\sin\\alpha = \\cos\\beta$.',
          formal:
            'Cofunction identity $\\sin(\\theta) = \\cos(90^\\circ - \\theta)$ and quotient identity $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$.',
        },
        keyFormulaTex: '\\sin\\theta = \\frac{\\text{Opp}}{\\text{Hyp}}, \\quad \\cos\\theta = \\frac{\\text{Adj}}{\\text{Hyp}}, \\quad \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}',
        symbolGuide: [
          { symbol: '\\theta', meaning: 'Reference acute angle inside the right triangle' },
          { symbol: '\\tan^{-1}', meaning: 'Inverse tangent — recovers angle from Opp/Adj' },
        ],
        steps: [
          {
            heading: 'Choose the Right Ratio',
            body: 'Have Adjacent + want Opposite? Pick $\\tan\\theta = O/A$ because it connects those exact two sides!',
            visualHint: 'Circle the known side and target side, then match SOH, CAH, or TOA!',
          },
        ],
      },
    ],
    labType: 'geometry-transform',
    labVariant: 'right-trig',
    labIntro:
      'Aim the Surveyor’s Laser at the Citadel Cliff! Slide Elevation Angle $\\theta$ and Ground Distance to observe live SOH–CAH–TOA ratios and altitude calculations.',
    discoveryQuests: [
      {
        id: 'g10-trig-q1',
        prompt: 'Set Elevation Angle $\\theta = 45^\\circ$ and verify that $\\tan(45^\\circ) = 1.00$ (Height equals Ground Distance)!',
        hint: 'Drag the Angle slider to 45°.',
        xpReward: 55,
      },
      {
        id: 'g10-trig-q2',
        prompt: 'Set $\\theta = 30^\\circ$ and check that $\\sin(30^\\circ) = 0.50$ regardless of how far back you move the ground distance!',
        hint: 'Set Angle = 30° and change Distance—notice sin(θ) never budges from 0.50!',
        xpReward: 60,
      },
    ],
    challenges: [
      {
        id: 'g10-trig-c1',
        type: 'numeric-input',
        title: 'Survey the Horizon Lighthouse',
        prompt:
          'You stand 50 meters from a lighthouse base and measure an elevation angle of $45^\\circ$ to the top. How many meters tall is the lighthouse?',
        mathTex: '\\tan(45^\\circ) = \\frac{h}{50} = 1',
        answer: 50,
        unit: 'm',
        hints: [
          'At 45°, the right triangle is isosceles (Opposite = Adjacent)!',
          'tan(45°) = 1, so h / 50 = 1.',
        ],
        explanation: 'tan(45°) = 1, so height h = 50 × 1 = 50 meters.',
      },
      {
        id: 'g10-trig-c2',
        type: 'numeric-input',
        title: 'Ramp Climb With sin(30°)',
        prompt:
          'A ski lift cable stretches 200 meters diagonally at a $30^\\circ$ angle above the ground. Given $\\sin(30^\\circ) = 0.5$, how many meters vertically does it climb?',
        mathTex: '\\sin(30^\\circ) = \\frac{h}{200} = 0.5',
        answer: 100,
        unit: 'm',
        hints: [
          'Height is Opposite to 30°, and 200 m is the Hypotenuse.',
          'h = 200 × sin(30°) = 200 × 0.5.',
        ],
        explanation: 'h = 200 × 0.5 = 100 meters.',
      },
      {
        id: 'g10-trig-c3',
        type: 'scenario-choice',
        title: 'Zooming a Right Triangle',
        prompt:
          'If you enlarge a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle to 5 times its original size, what happens to $\\sin(30^\\circ)$?',
        options: [
          { label: 'It stays exactly 0.5 because both Opposite and Hypotenuse scale by 5×', feedback: 'Yes! (5·Opp) / (5·Hyp) cancels the 5 completely!' },
          { label: 'It becomes 5 times bigger (2.5)', feedback: 'Sine cannot exceed 1 in a right triangle—scaling both sides leaves their ratio unchanged!' },
          { label: 'It shrinks to 0.1', feedback: 'Similarity preserves side ratios.' },
          { label: 'It depends on the new hypotenuse', feedback: 'That invariance is the entire reason trigonometry works!' },
        ],
        correctIndex: 0,
        hints: [
          'Sine is a RATIO of Opposite divided by Hypotenuse.',
          'If both top and bottom multiply by 5, what happens to the fraction?',
        ],
      },
    ],
    mapCoord: { col: 12, row: 2 },
  },
  {
    id: 'g10-3d-solids-surface',
    title: '3D Solids, Cavalieri & Surface Area',
    shortTitle: '3D Solids & Area',
    gradeLabel: 'Grade 10',
    gradeOrder: 12,
    realmId: 'horizon-citadel',
    stageId: 'abstract-architects',
    strand: 'geometry-spatial',
    tagline: 'Slanting a stack of coins never changes its volume (Cavalieri!), and cones are always 1/3 of their cylinder!',
    realWorldHook: 'Designing soda cans, ice cream cones, slanted towers, and planetary spheres.',
    prerequisites: ['g5-volume-3d', 'g7-circles-pi', 'g8-pythagorean'],
    crossLinks: [
      {
        targetId: 'g12-conic-sections',
        label: 'Cones Slice Into All Orbital Curves',
        explanation: 'Mastering 3D cones prepares you to slice them with planes to create circles, ellipses, parabolas, and hyperbolas!',
      },
      {
        targetId: 'g12-integrals',
        label: 'Cavalieri Slices Are Literally Integration!',
        explanation: 'Summing infinitely thin horizontal cross-sections $A(y)\\,dy$ is the exact idea behind Calculus volume integrals!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Leaning Stack of Coins',
        realLifeSetting: 'Citadel Mint',
        summaryByDepth: {
          story:
            'Stack 20 quarters straight up. Now gently push the stack sideways into a leaning tower! Did any metal disappear? Zero! That is Cavalieri’s Principle: same slice areas + same vertical height = identical volume!',
          visual:
            'Pointy solids (Pyramids & Cones) always hold exactly $\\frac{1}{3}$ the volume of a matching Prism or Cylinder ($V = \\frac{1}{3}Bh$).',
          formal:
            'Cavalieri’s Principle states that two solids with equal cross-sectional areas $A_1(y) = A_2(y)$ at every height $y \\in [0,h]$ possess equal volumes $\\int_0^h A(y)\\,dy$.',
        },
        steps: [
          {
            heading: 'Prism/Cylinder vs. Pyramid/Cone',
            body: 'Flat top ($V = B \\cdot h$); Pointed apex ($V = \\frac{1}{3} B \\cdot h$). Three full cones of water fill one matching cylinder!',
            mathTex: 'V_{\\text{cyl}} = \\pi r^2 h, \\qquad V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h',
            visualHint: 'Imagine pouring 3 cones of ice cream into a cup of the same base and height.',
          },
          {
            heading: 'Sphere Surface & Volume Harmony',
            body: 'A sphere of radius $r$ wraps $4$ flat great-circle skins around itself ($SA = 4\\pi r^2$) and holds $V = \\frac{4}{3}\\pi r^3$!',
            mathTex: 'V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3, \\qquad SA_{\\text{sphere}} = 4\\pi r^2',
            visualHint: 'Notice $4\\pi r^2$ is literally the derivative of $\\frac{4}{3}\\pi r^3$!',
          },
        ],
        misconception: {
          myth: 'Slanting a prism sideways increases its volume because its slanted edge is longer.',
          truth: 'Always use the PERPENDICULAR vertical height $h$, never the slanted edge! Shearing leaves volume 100% unchanged.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Unwrapping Nets for Surface Area',
        realLifeSetting: 'Can Factory',
        summaryByDepth: {
          story:
            'Peel the paper label off a soup can and lay it flat—it unrolls into a simple rectangle of width $2\\pi r$ and height $h$!',
          visual:
            'Unwrapping 3D faces into flat 2D nets reduces surface area to summing familiar circles, triangles, and rectangles.',
          formal:
            'Total cylinder surface area $SA = 2\\pi r^2 + 2\\pi r h$ sums two circular caps plus the unrolled lateral rectangle.',
        },
        steps: [
          {
            heading: 'Peel the Soup Can Label',
            body: 'Top circle ($\\pi r^2$) + Bottom circle ($\\pi r^2$) + Label rectangle ($2\\pi r \\cdot h$).',
            mathTex: 'SA_{\\text{cyl}} = 2\\pi r^2 + 2\\pi rh',
            visualHint: 'The label wraps all the way around the circle’s circumference $2\\pi r$!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Universal Volume Architecture',
        realLifeSetting: '3D Structural Lab',
        summaryByDepth: {
          story:
            'Only three core patterns cover every classic 3D solid: Full ($Bh$), Pointy ($\\frac{1}{3}Bh$), and Sphere ($\\frac{4}{3}\\pi r^3$).',
          visual:
            'Pythagoras connects slant height $\\ell$, vertical height $h$, and radius $r$ inside cones ($r^2 + h^2 = \\ell^2$).',
          formal:
            'Lateral surface area of a right circular cone is $\\pi r \\ell$ where $\\ell = \\sqrt{r^2 + h^2}$.',
        },
        keyFormulaTex: 'V_{\\text{prism/cyl}} = Bh, \\quad V_{\\text{pyr/cone}} = \\frac{1}{3}Bh, \\quad V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3',
        symbolGuide: [
          { symbol: 'B', meaning: 'Area of the 2D base (e.g. πr² for circles)' },
          { symbol: 'h', meaning: 'Perpendicular height straight up from the base' },
        ],
        steps: [
          {
            heading: '3× Scaling Rule Check',
            body: 'Surface area scales as $k^2$, while Volume scales as $k^3$—why elephants need thick legs!',
            visualHint: 'A giant cube twice as tall has 4× the skin and 8× the weight!',
          },
        ],
      },
    ],
    labType: 'polyhedra-3d',
    labVariant: 'cavalieri',
    labIntro:
      'Switch between 3D Cylinders, Cones, Pyramids, and Spheres, and drag the **Cavalieri Shear Slider** to tilt a stack of 20 glowing disks in 3D without changing its volume!',
    discoveryQuests: [
      {
        id: 'g10-solid-q1',
        prompt: 'Drag the Cavalieri Shear Slider past 45% to slant the 3D disk stack and verify Volume stays 100% invariant!',
        hint: 'Select Cylinder or Cavalieri Disks and drag the Shear Tilt slider.',
        xpReward: 55,
      },
      {
        id: 'g10-solid-q2',
        prompt: 'Switch between Cylinder and Cone at the same Radius and Height to verify $V_{\\text{cone}} = \\frac{1}{3} V_{\\text{cyl}}$!',
        hint: 'Click Cylinder, note the Volume, then click Cone at the same r and h.',
        xpReward: 60,
      },
    ],
    challenges: [
      {
        id: 'g10-solid-c1',
        type: 'numeric-input',
        title: 'Cone vs. Cylinder Fill',
        prompt:
          'A cylinder holds 90 cm³ of water. A cone has the EXACT same radius and height. How many cm³ of water does the cone hold?',
        mathTex: 'V_{\\text{cone}} = \\frac{1}{3} V_{\\text{cyl}} = ?',
        answer: 30,
        unit: 'cm³',
        hints: [
          'A cone always holds 1/3 the volume of a matching cylinder.',
          'Divide 90 ÷ 3.',
        ],
        explanation: 'V_cone = (1/3) × 90 = 30 cm³.',
      },
      {
        id: 'g10-solid-c2',
        type: 'scenario-choice',
        title: 'The Leaning Coin Tower',
        prompt:
          'Tower A is a straight stack of 30 identical coins. Tower B is the same 30 coins pushed into a slant. How do their volumes compare?',
        options: [
          { label: 'Exactly equal (Cavalieri’s Principle: same slice area and same vertical height)', feedback: 'Yes! Shearing horizontally moves layers sideways without adding or removing volume!' },
          { label: 'Tower B has larger volume because its slanted edge is longer', feedback: 'Slanted edge length does not add material—vertical height and cross-sections stay unchanged!' },
          { label: 'Tower A has larger volume', feedback: 'Every coin still has the exact same thickness and area.' },
          { label: 'Impossible to tell without the slant angle', feedback: 'Cavalieri’s Principle works for ANY slant angle as long as vertical height stays equal!' },
        ],
        correctIndex: 0,
        hints: [
          'Did pushing the coins sideways create new metal?',
          'Think about cross-sectional area at every height.',
        ],
      },
      {
        id: 'g10-solid-c3',
        type: 'numeric-input',
        title: 'Soup Can Label Width',
        prompt:
          'A cylindrical soup can has radius $r = 3$ cm and height $h = 10$ cm. Using $\\pi \\approx 3.14$, what is the lateral (label) surface area $2\\pi r h$ in cm²?',
        mathTex: '2 \\times 3.14 \\times 3 \\times 10 = ?',
        answer: 188.4,
        tolerance: 0.5,
        unit: 'cm²',
        hints: [
          'Unrolling the label makes a rectangle of width 2πr and height h.',
          '2 × 3.14 × 3 × 10 = 60 × 3.14.',
        ],
        explanation: '2 × 3.14 × 3 × 10 = 188.4 cm².',
      },
    ],
    mapCoord: { col: 12, row: 3 },
  },
  {
    id: 'g11-exp-log',
    title: 'Exponential Growth & Logarithms',
    shortTitle: 'Exp & Logs',
    gradeLabel: 'Grade 11',
    gradeOrder: 13,
    realmId: 'horizon-citadel',
    stageId: 'abstract-architects',
    strand: 'algebra-functions',
    tagline: 'A logarithm isn’t scary—it simply asks: "What EXPONENT gave me this number?"',
    realWorldHook: 'Earthquake Richter scales, sound decibels, pH acidity, and compound interest.',
    prerequisites: ['g8-exponents-scientific', 'g9-quadratics'],
    crossLinks: [
      {
        targetId: 'g12-probability-normal',
        label: 'Natural Constant e Powers the Bell Curve',
        explanation: 'The bell curve formula $e^{-z^2/2}$ uses the exact same continuous-growth constant $e \\approx 2.718$!',
      },
      {
        targetId: 'g12-limits-continuity',
        label: 'Continuous Compounding Defines e via a Limit',
        explanation: '$e = \\lim_{n\\to\\infty}(1 + 1/n)^n$ bridges discrete banking interest into smooth Calculus!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Richter Earthquakes & Sound Decibels',
        realLifeSetting: 'Seismic Observatory',
        summaryByDepth: {
          story:
            'Earthquakes can shake 10×, 100×, or 10,000,000× harder! Instead of huge unreadable zeros, scientists ask "What power of 10 is that?" A Magnitude 7 quake shakes $10^2 = 100\\times$ stronger than a Magnitude 5!',
          visual:
            'Exponentials ($y = b^x$) and Logarithms ($y = \\log_b x$) are mirror-image inverses across the diagonal line $y = x$.',
          formal:
            'For $b > 0, b \\neq 1$, $\\log_b: (0,\\infty) \\to \\mathbb{R}$ is the unique inverse of $b^x$: $y = \\log_b(x) \\iff b^y = x$.',
        },
        steps: [
          {
            heading: 'Translate Every Log Into a Question',
            body: '$\\log_2(8)$ simply asks: "2 to WHAT power equals 8?" Since $2^3 = 8$, the answer is $3$!',
            mathTex: '\\log_2(8) = 3 \\iff 2^3 = 8',
            visualHint: 'A log IS an exponent!',
          },
          {
            heading: 'Why Logs Turn Multiplication Into Addition',
            body: 'Because multiplying $b^m \\cdot b^n = b^{m+n}$ ADDS exponents, $\\log(AB) = \\log A + \\log B$!',
            mathTex: '\\log_b(AB) = \\log_b A + \\log_b B',
            visualHint: 'Before calculators, engineers multiplied huge numbers just by adding logs on a slide rule!',
          },
        ],
        misconception: {
          myth: 'log(A + B) equals log(A) + log(B).',
          truth: 'Logs turn MULTIPLICATION inside into addition outside: $\\log(AB) = \\log A + \\log B$. There is no shortcut to split $\\log(A+B)$!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Mirror Twin Across y = x',
        realLifeSetting: 'Horizon Mirror Lab',
        summaryByDepth: {
          story:
            'Watch $y = 2^x$ soar skyward while passing through $(0, 1)$ and $(3, 8)$. Flip across the mirror $y = x$ and you get $y = \\log_2(x)$ gliding calmly through $(1, 0)$ and $(8, 3)$!',
          visual:
            'Every point $(t, b^t)$ on the exponential curve mirrors to $(b^t, t)$ on the logarithm curve.',
          formal:
            'Swapping domain and codomain flips the horizontal asymptote $y = 0$ of $b^x$ into the vertical asymptote $x = 0$ of $\\log_b(x)$.',
        },
        steps: [
          {
            heading: 'Why You Can’t Take Log of Zero or Negatives',
            body: 'Since $2^x$ is ALWAYS strictly positive, $\\log_2(x)$ only exists for $x > 0$!',
            mathTex: 'b^x > 0 \\implies \\text{Domain}(\\log_b) = (0, \\infty)',
            visualHint: 'Look at the mirror curve: it never crosses left of the y-axis!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Compound Interest & Half-Life',
        realLifeSetting: 'Banking & Carbon Dating',
        summaryByDepth: {
          story:
            'Compound growth multiplies by $(1 + r)$ every period; continuous growth uses Euler’s natural base $e \\approx 2.71828$!',
          visual:
            'Solving $A_0(1+r)^t = 2A_0$ for doubling time $t$ uses logarithms to pull the exponent $t$ down to earth!',
          formal:
            '$\\log_b(x^k) = k\\log_b(x)$ linearizes exponential equations; natural log $\\ln(x) = \\log_e(x)$ has derivative $1/x$.',
        },
        keyFormulaTex: 'y = \\log_b(x) \\iff b^y = x, \\qquad A(t) = P e^{rt}',
        symbolGuide: [
          { symbol: 'e', meaning: 'Euler’s constant (≈ 2.71828) for 100% continuous compounding' },
          { symbol: '\\ln(x)', meaning: 'Natural logarithm (log base e)' },
        ],
        steps: [
          {
            heading: 'Pull Exponents Down With Logs',
            body: 'To solve $2^t = 10$, take $\\log$ of both sides: $t \\log 2 = \\log 10 \\implies t = \\frac{\\log 10}{\\log 2} \\approx 3.32$!',
            mathTex: '2^t = 10 \\implies t = \\log_2(10) \\approx 3.32',
            visualHint: 'Logs are the crane that lifts variables down out of the exponent!',
          },
        ],
      },
    ],
    labType: 'function-graph',
    labVariant: 'exp-log',
    labIntro:
      'Explore $y = b^x$ and its inverse $y = \\log_b(x)$ mirrored across $y = x$! Drag the reflection coordinate $(t, b^t) \\leftrightarrow (b^t, t)$ and tune base $b$.',
    discoveryQuests: [
      {
        id: 'g11-log-q1',
        prompt: 'Set Base $b = 2$ and slide $t = 3$ to watch $(3, 8)$ mirror directly to $(8, 3)$ across $y = x$!',
        hint: 'Set Base b = 2 and Point t = 3.',
        xpReward: 55,
      },
      {
        id: 'g11-log-q2',
        prompt: 'Slide Base $b$ close to $e \\approx 2.7$ (or click "Use Natural Base e") and inspect $(0, 1) \\leftrightarrow (1, 0)$!',
        hint: 'Click the "Base e (2.718)" preset button.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g11-log-c1',
        type: 'numeric-input',
        title: 'Translate the Logarithm',
        prompt: 'Evaluate $\\log_3(81)$ (3 to what power equals 81?).',
        mathTex: '\\log_3(81) = ?',
        answer: 4,
        hints: [
          'Count powers of 3: 3¹ = 3, 3² = 9, 3³ = 27...',
          'Multiply 27 × 3.',
        ],
        explanation: '3⁴ = 81, so log₃(81) = 4.',
      },
      {
        id: 'g11-log-c2',
        type: 'numeric-input',
        title: 'Richter Quake Power',
        prompt:
          'Each +1 step on the Richter earthquake scale means 10× stronger ground shaking. How many times stronger is a Magnitude 7 quake than a Magnitude 4 quake?',
        mathTex: '10^{7 - 4} = ?',
        answer: 1000,
        unit: '×',
        hints: [
          'Count how many steps separate 4 and 7 (7 - 4 = 3 steps).',
          'Compute 10³.',
        ],
        explanation: '3 Richter steps = 10 × 10 × 10 = 1,000 times stronger!',
      },
      {
        id: 'g11-log-c3',
        type: 'scenario-choice',
        title: 'Inverse Reflection Point',
        prompt:
          'If $(2, 25)$ lies on the graph of $y = 5^x$, which point MUST lie on $y = \\log_5(x)$?',
        options: [
          { label: '(25, 2)', feedback: 'Yes! Reflecting across y = x swaps x and y coordinates: log₅(25) = 2!' },
          { label: '(-2, 25)', feedback: 'Negating x doesn’t invert 5ˣ; you cannot even take log₅(-2)!' },
          { label: '(2, -25)', feedback: 'Inverses swap input and output coordinates.' },
          { label: '(5, 25)', feedback: 'Check: log₅(5) = 1, not 25.' },
        ],
        correctIndex: 0,
        hints: [
          'Inverse functions swap inputs and outputs across the mirror y = x.',
          'Swap (2, 25)!',
        ],
      },
    ],
    mapCoord: { col: 12, row: 0 },
  },
  {
    id: 'g11-unit-circle-waves',
    title: 'Unit Circle & Trigonometric Waves',
    shortTitle: 'Unit Circle & Waves',
    gradeLabel: 'Grade 11',
    gradeOrder: 13,
    realmId: 'horizon-citadel',
    stageId: 'abstract-architects',
    strand: 'algebra-functions',
    tagline: 'Spinning around a circle of radius 1 draws smooth sine and cosine waves across time!',
    realWorldHook: 'Ferris wheel heights, sound waves, AC electricity, and ocean tides.',
    prerequisites: ['g7-circles-pi', 'g10-trig-right-triangle'],
    crossLinks: [
      {
        targetId: 'g8-pythagorean',
        label: 'Pythagorean Identity cos²θ + sin²θ = 1',
        explanation: 'Every point $(\\cos\\theta, \\sin\\theta)$ sits at distance 1 from the origin, proving $\\cos^2\\theta + \\sin^2\\theta = 1$!',
      },
      {
        targetId: 'g12-derivatives',
        label: 'Sine’s Slope Is Literally Cosine!',
        explanation: 'Watch the wave: wherever $\\sin\\theta$ is flattest (peak at $90^\\circ$), $\\cos\\theta = 0$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Ferris Wheel Height Tracker',
        realLifeSetting: 'Horizon Ferris Wheel',
        summaryByDepth: {
          story:
            'Ride a glowing Ferris wheel of radius 1! As you spin round and round past $90^\\circ, 180^\\circ, 270^\\circ$, your vertical height is $\\sin\\theta$ and your horizontal position is $\\cos\\theta$—plotting their trails over time creates smooth ocean waves!',
          visual:
            'On the Unit Circle ($r = 1$), $(x, y) = (\\cos\\theta, \\sin\\theta)$ extends trig seamlessly to ALL angles from $-\\infty$ to $+\\infty$!',
          formal:
            'Parameterizing $S^1$ by arc-length radian $\\theta$ defines $2\\pi$-periodic functions $\\cos\\theta, \\sin\\theta$ satisfying $\\cos^2\\theta + \\sin^2\\theta = 1$.',
        },
        steps: [
          {
            heading: 'Radians Measure Actual Rim Distance',
            body: 'A full circle of radius 1 has circumference $2\\pi$! So $360^\\circ = 2\\pi$ rad, $180^\\circ = \\pi$ rad, and $90^\\circ = \\pi/2$ rad.',
            mathTex: '180^\\circ = \\pi\\text{ rad} \\implies 90^\\circ = \\frac{\\pi}{2}',
            visualHint: '1 radian is the angle when the curved arc equals 1 radius long (≈ 57.3°)!',
          },
          {
            heading: 'Wave Parameters A and B',
            body: 'In $y = A \\sin(B\\theta)$: Amplitude $A$ stretches wave height; Frequency $B$ squeezes more waves inside $2\\pi$ (Period $= 2\\pi / B$)!',
            mathTex: '\\text{Period} = \\frac{2\\pi}{B}',
            visualHint: 'Higher B spins the Ferris wheel faster → shorter time per full loop!',
          },
        ],
        misconception: {
          myth: 'sin(θ) is always positive and stops working past 90°.',
          truth: 'Once the Ferris wheel drops into Quadrants III & IV (below the axle), y = sin(θ) smoothly turns negative down to -1!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Phasor-to-Wave Projection',
        realLifeSetting: 'Oscilloscope Lab',
        summaryByDepth: {
          story:
            'A laser pointer attached to the spinning wheel shines horizontally onto a moving paper scroll—literally drawing $y = \\sin\\theta$ live before your eyes!',
          visual:
            'Seeing $(\\cos\\theta, \\sin\\theta)$ project onto scrolling waves connects circular rotation and periodic oscillation forever.',
          formal:
            'Euler projection $\\operatorname{Im}(e^{i\\theta}) = \\sin\\theta$ and $\\operatorname{Re}(e^{i\\theta}) = \\cos\\theta$ unify circular motion and harmonic waves.',
        },
        steps: [
          {
            heading: 'Four Compass Checkpoints',
            body: '$0^\\circ: (1,0)$, $90^\\circ: (0,1)$, $180^\\circ: (-1,0)$, $270^\\circ: (0,-1)$—read $(\\cos\\theta, \\sin\\theta)$ straight off the axes!',
            visualHint: 'Cosine = X (left/right). Sine = Y (up/down). Alphabetical: C before S, X before Y!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Pythagorean Identity & Radian Conversion',
        realLifeSetting: 'Wave Synthesizer',
        summaryByDepth: {
          story:
            'Because every point on the unit circle is distance 1 from $(0,0)$, $x^2 + y^2 = 1$ becomes $\\cos^2\\theta + \\sin^2\\theta = 1$!',
          visual:
            'Convert degrees to radians by multiplying by $\\frac{\\pi}{180^\\circ}$.',
          formal:
            'Phase shift $\\cos(\\theta) = \\sin(\\theta + \\pi/2)$ shows cosine is simply a quarter-cycle shifted sine wave.',
        },
        keyFormulaTex: '(x,y) = (\\cos\\theta, \\sin\\theta), \\qquad \\cos^2\\theta + \\sin^2\\theta = 1',
        symbolGuide: [
          { symbol: '\\cos\\theta', meaning: 'Horizontal x-coordinate on the radius-1 Unit Circle' },
          { symbol: '\\sin\\theta', meaning: 'Vertical y-coordinate on the radius-1 Unit Circle' },
        ],
        steps: [
          {
            heading: 'Check Negative Angles Too',
            body: 'Spinning clockwise $-90^\\circ$ lands at the bottom $(0, -1)$, same as $+270^\\circ$!',
            visualHint: 'Coterminal angles differ by multiples of $360^\\circ$ ($2\\pi$).',
          },
        ],
      },
    ],
    labType: 'unit-circle-wave',
    labVariant: 'phasor',
    labIntro:
      'Spin the Horizon Ferris Wheel! Watch $(x, y) = (\\cos\\theta, \\sin\\theta)$ project smoothly onto live Sine and Cosine waves while tuning Amplitude $A$ and Frequency $B$.',
    discoveryQuests: [
      {
        id: 'g11-uc-q1',
        prompt: 'Move the Ferris wheel angle to $90^\\circ$ ($\\pi/2$ rad) and verify $(\\cos, \\sin) = (0, 1)$ at the peak!',
        hint: 'Pause if spinning and drag Angle θ to 90° (or click the 90° preset).',
        xpReward: 55,
      },
      {
        id: 'g11-uc-q2',
        prompt: 'Double the Frequency $B = 2$ (or Amplitude $A = 2$) and watch the live wave compress/stretch!',
        hint: 'Adjust the Amplitude A or Frequency B slider.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g11-uc-c1',
        type: 'numeric-input',
        title: 'Bottom of the Ferris Wheel',
        prompt: 'At $\\theta = 270^\\circ$ ($\\frac{3\\pi}{2}$ radians), what is the exact value of $\\sin(270^\\circ)$?',
        mathTex: '\\sin(270^\\circ) = ?',
        answer: -1,
        hints: [
          'Sine is the Y-coordinate on the radius-1 unit circle.',
          'At 270°, you are straight at the bottom (0, -1)!',
        ],
        explanation: 'At 270°, the unit circle point is (0, -1), so sin(270°) = -1.',
      },
      {
        id: 'g11-uc-c2',
        type: 'interactive-target',
        title: 'Tune Wave Amplitude',
        prompt:
          'A sound wave modeled by $y = A\\sin(x)$ needs a peak height of $2.5$ units. Set Amplitude $A$ to match!',
        sliderLabel: 'Amplitude (A)',
        min: 0.5,
        max: 4,
        step: 0.5,
        initial: 1,
        target: 2.5,
        tolerance: 0.1,
        visualMode: 'wave-amplitude',
        hints: [
          'Since max(sin x) = 1, the wave’s peak height equals A.',
          'Set Amplitude A = 2.5.',
        ],
        explanation: 'Peak height of A·sin(x) is |A| = 2.5.',
      },
      {
        id: 'g11-uc-c3',
        type: 'scenario-choice',
        title: 'Degrees to Radians',
        prompt: 'How many radians equal $60^\\circ$?',
        options: [
          { label: 'π / 3 radians', feedback: 'Yes! Since 180° = π radians, dividing 180° by 3 gives 60° = π/3!' },
          { label: 'π / 6 radians', feedback: '180° / 6 = 30°, not 60°!' },
          { label: 'π / 4 radians', feedback: '180° / 4 = 45°.' },
          { label: '2π / 3 radians', feedback: '2π/3 is 120°.' },
        ],
        correctIndex: 0,
        hints: [
          'Remember π radians = 180°.',
          'What do you divide 180° by to get 60°?',
        ],
      },
    ],
    mapCoord: { col: 13, row: 2 },
  },
  {
    id: 'g11-complex-vectors',
    title: 'Vectors, Complex Numbers & Matrices',
    shortTitle: 'Vectors & Matrices',
    gradeLabel: 'Grades 11–12',
    gradeOrder: 14,
    realmId: 'horizon-citadel',
    stageId: 'abstract-architects',
    strand: 'geometry-spatial',
    tagline: 'Vectors capture speed + direction, complex i rotates 90°, and 2×2 matrices warp all of 2D space!',
    realWorldHook: 'Airplanes fighting crosswinds, 3D graphics engines, and quantum/electrical phasors.',
    prerequisites: ['g8-transformations', 'g9-quadratics', 'g10-trig-right-triangle'],
    crossLinks: [
      {
        targetId: 'g8-transformations',
        label: 'Matrices Encode All Geometric Transformations!',
        explanation: 'Every rotation, reflection, shear, and scaling from Grade 8 lives inside a 2×2 matrix!',
      },
      {
        targetId: 'g8-systems-equations',
        label: 'Matrices Solve Large Linear Systems',
        explanation: 'Determinants tell instantly whether a linear system has a unique crossing ($\det \\neq 0$)!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Airplane vs. Crosswind Vectors',
        realLifeSetting: 'Horizon Flight Control',
        summaryByDepth: {
          story:
            'A jet aims East at $\\langle 3, 0 \\rangle$, while a crosswind pushes North at $\\langle 0, 4 \\rangle$. Lay them tip-to-tail: the jet actually flies diagonally along $\\langle 3, 4 \\rangle$ at speed $\\sqrt{3^2+4^2} = 5$!',
          visual:
            'Vectors add component-wise (tip-to-tail geometry); Dot Product measures alignment; 2×2 matrices move basis axes $\\hat{i}, \\hat{j}$ to deform the entire grid!',
          formal:
            'Vectors in $\\mathbb{R}^2$ support norm $\\|\\mathbf{v}\\| = \\sqrt{v_x^2+v_y^2}$ and inner product $\\mathbf{u}\\cdot\\mathbf{v} = u_xv_x + u_yv_y$; linear maps $T(\\mathbf{x}) = A\\mathbf{x}$ scale area by $|\\det A|$.',
        },
        steps: [
          {
            heading: 'Add Tips to Tails Component-by-Component',
            body: '$\\langle 2, 1 \\rangle + \\langle 1, 3 \\rangle = \\langle 2+1, 1+3 \\rangle = \\langle 3, 4 \\rangle$!',
            mathTex: '\\langle u_x, u_y \\rangle + \\langle v_x, v_y \\rangle = \\langle u_x+v_x, u_y+v_y \\rangle',
            visualHint: 'Walk East+East together, then North+North together!',
          },
          {
            heading: 'Imaginary i = 90° Rotation!',
            body: 'Multiplying $1$ by $i$ rotates $90^\\circ$ to $i$; multiply by $i$ AGAIN ($90^\\circ + 90^\\circ = 180^\\circ$) and you land at $-1$, proving $i^2 = -1$!',
            mathTex: 'i^2 = -1 \\iff \\text{Two } 90^\\circ \\text{ turns} = 180^\\circ \\text{ flip!}',
            visualHint: 'Complex numbers aren’t "imaginary"—they are 2D rotation-scalers!',
          },
        ],
        misconception: {
          myth: 'Vectors add their lengths directly (speed 3 + wind 4 = speed 7), OR i has no geometric meaning.',
          truth: 'Perpendicular vectors form a right triangle (3-4-5, not 7!), and $i$ literally means a $90^\\circ$ counter-clockwise turn!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Where Do i-hat and j-hat Land?',
        realLifeSetting: '3D Graphics Warper',
        summaryByDepth: {
          story:
            'A 2×2 matrix $\\begin{bmatrix}a & b \\\\ c & d\\end{bmatrix}$ is just a postcard telling the grid where unit arrow $\\hat{i} = (1,0)$ lands — column 1: $(a,c)$ — and where $\\hat{j} = (0,1)$ lands — column 2: $(b,d)$!',
          visual:
            'Watch the entire coordinate grid smoothly bend and spin as you move $\\hat{i}$ and $\\hat{j}$; the determinant $ad - bc$ is the exact area of the transformed unit square!',
          formal:
            'Columns of $A$ are $T(\\mathbf{e}_1), T(\\mathbf{e}_2)$; signed parallelogram area $\\det(A) = ad - bc = 0$ indicates dimensional collapse.',
        },
        steps: [
          {
            heading: 'Read Any Matrix by Its Columns',
            body: '$\\begin{bmatrix}0 & -1 \\\\ 1 & 0\\end{bmatrix}$ sends $\\hat{i} \\to (0,1)$ and $\\hat{j} \\to (-1,0)$ — a pure $90^\\circ$ rotation!',
            visualHint: 'Just track the red (i-hat) and cyan (j-hat) basis arrows!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Dot Product & Determinant',
        realLifeSetting: 'Physics & Graphics Core',
        summaryByDepth: {
          story:
            'Dot product tests if two arrows point together ($>0$), are perpendicular ($=0$), or oppose ($<0$). Determinant tests how much area a matrix stretches!',
          visual:
            'Orthogonal vectors have $\\mathbf{u}\\cdot\\mathbf{v} = 0$; singular matrices crush space flat ($\det A = 0$).',
          formal:
            '$\\mathbf{u}\\cdot\\mathbf{v} = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$; matrix product $(AB)_{ij} = \\sum_k A_{ik}B_{kj}$.',
        },
        keyFormulaTex: '\\|\\mathbf{v}\\| = \\sqrt{v_x^2 + v_y^2}, \\qquad \\det\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix} = ad - bc',
        symbolGuide: [
          { symbol: 'i', meaning: 'Imaginary unit (i² = -1) representing 90° rotation' },
          { symbol: '\\det(A)', meaning: 'Area scale factor of the 2×2 matrix transformation' },
        ],
        steps: [
          {
            heading: 'Compute Magnitude From Components',
            body: 'For $\\mathbf{v} = \\langle 6, 8 \\rangle$, length $= \\sqrt{36 + 64} = 10$.',
            visualHint: 'Same Pythagorean rule!',
          },
        ],
      },
    ],
    labType: 'vector-matrix',
    labVariant: 'vectors-matrix',
    labIntro:
      'Switch between **Vector Flight Lab** (combine aircraft + wind vectors tip-to-tail) and **Matrix Space Warper** (drag $\\hat{i}, \\hat{j}$ or click Multiply by $i$ to warp 2D space & watch $\\det(A)$)!',
    discoveryQuests: [
      {
        id: 'g11-vec-q1',
        prompt: 'In Vector Flight mode, align a perpendicular crosswind so the Dot Product $\\mathbf{u}\\cdot\\mathbf{v} = 0$!',
        hint: 'Try Plane u = (3, 0) and Wind v = (0, 4) to see u · v = 0 and |u + v| = 5.',
        xpReward: 55,
      },
      {
        id: 'g11-vec-q2',
        prompt: 'Switch to Matrix Warper and click "Rotate 90° (× i)" or tune a matrix with $\\det(A) \\ge 2$!',
        hint: 'Open the Matrix Warper tab and test a preset or drag i-hat / j-hat.',
        xpReward: 60,
      },
    ],
    challenges: [
      {
        id: 'g11-vec-c1',
        type: 'numeric-input',
        title: 'Jet + Crosswind Ground Speed',
        prompt:
          'A drone flies East at $\\langle 6, 0 \\rangle$ m/s while wind pushes North at $\\langle 0, 8 \\rangle$ m/s. What is its true diagonal ground speed $\\|\\mathbf{u} + \\mathbf{v}\\|$ in m/s?',
        mathTex: '\\|\\langle 6, 8 \\rangle\\| = \\sqrt{6^2 + 8^2} = ?',
        answer: 10,
        unit: 'm/s',
        hints: [
          'First add components: <6, 0> + <0, 8> = <6, 8>.',
          'Use Pythagoras: √(6² + 8²).',
        ],
        explanation: '√(36 + 64) = √100 = 10 m/s.',
      },
      {
        id: 'g11-vec-c2',
        type: 'numeric-input',
        title: 'Matrix Area Stretch',
        prompt:
          'What is the determinant (area scale factor) of the matrix $\\begin{bmatrix}3 & 1\\\\ 2 & 4\\end{bmatrix}$?',
        mathTex: '\\det = ad - bc = (3)(4) - (1)(2) = ?',
        answer: 10,
        hints: [
          'Multiply main diagonal: 3 × 4 = 12.',
          'Subtract cross diagonal: 12 - (1 × 2).',
        ],
        explanation: 'det = (3)(4) - (1)(2) = 12 - 2 = 10.',
      },
      {
        id: 'g11-vec-c3',
        type: 'scenario-choice',
        title: 'Complex Power Rotation',
        prompt:
          'In the complex plane, multiplying by $i$ rotates $90^\\circ$ counter-clockwise. Starting at $1$, where does $i^3$ land?',
        options: [
          { label: '-i (270°, pointing straight down)', feedback: 'Yes! Three 90° turns: 1 → i → -1 → -i!' },
          { label: 'i (90°, pointing straight up)', feedback: 'That’s i¹; i³ turns three times (270°).' },
          { label: '-1 (180°, pointing left)', feedback: 'That’s i²; turn one more 90°!' },
          { label: '1 (360°, back to start)', feedback: 'Back to 1 takes four turns: i⁴ = 1.' },
        ],
        correctIndex: 0,
        hints: [
          'i¹ = i, i² = -1.',
          'Multiply -1 by i one more time!',
        ],
      },
    ],
    mapCoord: { col: 13, row: 3 },
  },
  {
    id: 'g12-conic-sections',
    title: 'Conic Sections in 3D',
    shortTitle: 'Conic Sections',
    gradeLabel: 'Grades 11–12',
    gradeOrder: 15,
    realmId: 'infinity-observatory',
    stageId: 'abstract-architects',
    strand: 'geometry-spatial',
    tagline: 'One single 3D double-cone sliced by a laser plane generates Circles, Ellipses, Parabolas, AND Hyperbolas!',
    realWorldHook: 'Planetary orbits (ellipses), satellite dishes (parabolas), and sonic booms (hyperbolas).',
    prerequisites: ['g7-circles-pi', 'g9-quadratics', 'g10-3d-solids-surface'],
    crossLinks: [
      {
        targetId: 'g9-quadratics',
        label: 'Quadratic Curves Are Parabolic Cone Slices',
        explanation: 'The parabola $y = ax^2$ from Algebra 1 is literally the critical $45^\\circ$ laser slice of a 3D cone!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Flashlight Beam on a Wall',
        realLifeSetting: 'Observatory Dome',
        summaryByDepth: {
          story:
            'Shine a circular flashlight beam straight at a wall → Circle! Tilt the flashlight slightly → stretched Ellipse! Aim parallel to the ceiling → open Parabola! Slice both halves of a double cone steeply → twin-branch Hyperbola!',
          visual:
            'Comparing Plane Tilt Angle against the Cone’s Slant Angle ($45^\\circ$) unifies all four curves in one breathtaking 3D geometry.',
          formal:
            'Non-degenerate intersections of $z^2 = x^2 + y^2$ with planes $z = mx + h$ classify by eccentricity $e = \\frac{\\sin\\alpha}{\\sin\\beta}$: $e=0$ (circle), $0<e<1$ (ellipse), $e=1$ (parabola), $e>1$ (hyperbola).',
        },
        steps: [
          {
            heading: 'Four Slices From One Cone',
            body: 'Tilt $= 0^\\circ$: Circle. Tilt $< 45^\\circ$: Ellipse. Tilt $= 45^\\circ$: Parabola. Tilt $> 45^\\circ$: Hyperbola hitting BOTH cones!',
            mathTex: 'e=0 \\text{ Circle} \\to 0<e<1 \\text{ Ellipse} \\to e=1 \\text{ Parabola} \\to e>1 \\text{ Hyperbola}',
            visualHint: 'Watch the laser plane’s angle relative to the cone wall!',
          },
          {
            heading: 'Reflective Focus Superpowers',
            body: 'Ellipses bounce whispers from Focus 1 straight to Focus 2; Parabolas focus parallel starlight from deep space right onto one receiver!',
            visualHint: 'That’s why telescopes and satellite dishes are parabolic!',
          },
        ],
        misconception: {
          myth: 'Circles, ellipses, parabolas, and hyperbolas are four completely unrelated curves.',
          truth: 'They are one unified family! Gently tilting a plane through a 3D cone morphs them smoothly one into the next.',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Watch Signs in the Equation',
        realLifeSetting: 'Algebraic Classifier',
        summaryByDepth: {
          story:
            'Look at $Ax^2 + By^2$: both positive & equal → Circle; both positive & unequal → Ellipse; ONE variable missing squared → Parabola; opposite signs ($x^2 - y^2$) → Hyperbola!',
          visual:
            'The algebraic sign of $x^2$ and $y^2$ mirrors the 3D slice angle directly.',
          formal:
            'Discriminant $B^2 - 4AC$ of the general quadratic $Ax^2+Bxy+Cy^2+\\dots=0$ mirrors conic classification.',
        },
        steps: [
          {
            heading: 'Spot Plus vs. Minus',
            body: '$\\frac{x^2}{9} + \\frac{y^2}{4} = 1$ (Plus = closed Ellipse). $\\frac{x^2}{9} - \\frac{y^2}{4} = 1$ (Minus = open two-branch Hyperbola)!',
            mathTex: '\\frac{x^2}{a^2} \\pm \\frac{y^2}{b^2} = 1',
            visualHint: 'Plus pulls the curve closed; Minus flings two branches apart!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Eccentricity & Orbits',
        realLifeSetting: 'Kepler Orbit Desk',
        summaryByDepth: {
          story:
            'Earth’s orbit is an ellipse with tiny eccentricity $e \\approx 0.017$ (nearly circular!); Halley’s Comet is stretched ($e \\approx 0.967$); unbound interstellar comets fly hyperbolas ($e > 1$)!',
          visual:
            'Eccentricity $e$ measures how "squashed" or open the conic slice is.',
          formal:
            'In polar coordinates from a focus, every conic satisfies $r(\\theta) = \\frac{ed}{1 + e\\cos\\theta}$.',
        },
        keyFormulaTex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\text{ (Ellipse)}, \\qquad \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\text{ (Hyperbola)}',
        symbolGuide: [
          { symbol: 'e', meaning: 'Eccentricity — 0 circle, <1 ellipse, 1 parabola, >1 hyperbola' },
          { symbol: 'a, b', meaning: 'Semi-axes stretching horizontal and vertical radii' },
        ],
        steps: [
          {
            heading: 'Orbit Speed & Focus',
            body: 'The Sun sits at ONE focus of Earth’s elliptical orbit, not the exact geometric center!',
            visualHint: 'Move foci apart to watch eccentricity rise from 0 toward 1.',
          },
        ],
      },
    ],
    labType: 'conics-3d',
    labVariant: 'double-cone',
    labIntro:
      'Orbit a true 3D crystal Double Cone! Drag the Laser Cutting Plane’s Tilt Angle ($0^\\circ$ to $85^\\circ$) and Height Offset to slice out glowing Circles, Ellipses, Parabolas, and Hyperbolas in real time.',
    discoveryQuests: [
      {
        id: 'g12-conic-q1',
        prompt: 'Tilt the 3D laser plane to generate an Ellipse ($0^\\circ < \\text{tilt} < 45^\\circ$) and observe the closed oval intersection!',
        hint: 'Drag the Plane Tilt slider between 10° and 38°.',
        xpReward: 55,
      },
      {
        id: 'g12-conic-q2',
        prompt: 'Push Plane Tilt past $50^\\circ$ to slice BOTH the upper and lower 3D cones into a two-branch Hyperbola!',
        hint: 'Slide Plane Tilt ≥ 52° (with Height near 0.2–1.0).',
        xpReward: 60,
      },
    ],
    challenges: [
      {
        id: 'g12-conic-c1',
        type: 'interactive-target',
        title: 'Slice a Parabolic Dish',
        prompt:
          'A cone has wall angle $45^\\circ$. Tilt the laser cutting plane to the exact critical angle that produces a PARABOLA ($e = 1.00$)!',
        sliderLabel: 'Plane Tilt (°)',
        min: 0,
        max: 80,
        step: 5,
        initial: 15,
        target: 45,
        tolerance: 2,
        visualMode: 'conic-tilt',
        hints: [
          'A parabola appears when the cutting plane runs parallel to the cone’s 45° slant edge!',
          'Set Tilt Angle = 45°.',
        ],
        explanation: 'Matching the 45° cone slant angle cuts a single open Parabola (e = 1)!',
      },
      {
        id: 'g12-conic-c2',
        type: 'scenario-choice',
        title: 'Classify by Equation',
        prompt: 'Which conic section is described by $\\frac{x^2}{25} - \\frac{y^2}{16} = 1$?',
        options: [
          { label: 'Hyperbola (two branches, opposite signs on x² and y²)', feedback: 'Yes! Subtraction between x² and y² opens into a twin-branch hyperbola!' },
          { label: 'Ellipse', feedback: 'An ellipse has a PLUS sign (+) between x²/a² and y²/b².' },
          { label: 'Circle', feedback: 'A circle has a PLUS sign AND equal coefficients (x² + y² = r²).' },
          { label: 'Parabola', feedback: 'A parabola only squares ONE variable (like y = ax²).' },
        ],
        correctIndex: 0,
        hints: [
          'Look at the minus sign between the x² term and the y² term.',
          'Both variables are squared with opposite signs.',
        ],
      },
      {
        id: 'g12-conic-c3',
        type: 'scenario-choice',
        title: 'Deep Space Telescope Mirror',
        prompt:
          'Why do radio telescopes and car headlights use a PARABOLIC shape instead of a flat mirror?',
        options: [
          { label: 'A parabola reflects all incoming parallel rays straight onto ONE single Focus point', feedback: 'Spot on! That concentrates faint starlight or projects a tight headlight beam!' },
          { label: 'Because parabolas are closed ovals', feedback: 'Ellipses are closed ovals; parabolas are open dishes.' },
          { label: 'Because a parabola has eccentricity 0', feedback: 'Circles have eccentricity 0; parabolas have eccentricity 1.' },
          { label: 'Because it splits light into two branches', feedback: 'Hyperbolas have two branches.' },
        ],
        correctIndex: 0,
        hints: [
          'Think about concentrating incoming parallel signals from distant stars.',
          'Every parallel ray bounces off a parabola through its Focus!',
        ],
      },
    ],
    mapCoord: { col: 14, row: 2 },
  },
  {
    id: 'g12-probability-normal',
    title: 'Normal Distributions & Z-Scores',
    shortTitle: 'Normal & Z-Score',
    gradeLabel: 'Grades 11–12',
    gradeOrder: 15,
    realmId: 'infinity-observatory',
    stageId: 'abstract-architects',
    strand: 'data-probability',
    tagline: 'Countless tiny random pushes stack naturally into one universal Bell Curve—governed by 68-95-99.7%!',
    realWorldHook: 'Human heights, manufacturing quality tolerances, SAT percentiles, and sensor noise.',
    prerequisites: ['g6-statistics-spread', 'g7-probability', 'g11-exp-log'],
    crossLinks: [
      {
        targetId: 'g12-integrals',
        label: 'Bell Curve Probability IS Area Under a Curve!',
        explanation: 'Finding the probability between $z_1$ and $z_2$ is literally computing the definite integral $\\int_{z_1}^{z_2} \\phi(z)\\,dz$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Galton Bead Pegboard',
        realLifeSetting: 'Observatory Probability Tower',
        summaryByDepth: {
          story:
            'Drop 500 beads down a triangle of pegs—each bounce goes 50/50 left or right. Almost every bead lands near the middle, and rare all-left or all-right streaks taper symmetrically into the famous Bell Curve!',
          visual:
            'Any Normal distribution $N(\\mu, \\sigma)$ centers at Mean $\\mu$ with width set by Standard Deviation $\\sigma$, obeying the **68–95–99.7% Empirical Rule**!',
          formal:
            'Probability density $f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}$; standardization $z = \\frac{x-\\mu}{\\sigma}$ maps every normal curve onto $N(0,1)$.',
        },
        steps: [
          {
            heading: 'The 68–95–99.7% Rule of Thumb',
            body: 'Within $\\pm 1\\sigma$: ~68% of data. Within $\\pm 2\\sigma$: ~95%. Within $\\pm 3\\sigma$: ~99.7%!',
            mathTex: 'P(|Z| \\le 1)\\approx 68\\%, \\quad P(|Z| \\le 2)\\approx 95\\%, \\quad P(|Z| \\le 3)\\approx 99.7\\%',
            visualHint: 'Picture three nested arches around the center peak!',
          },
          {
            heading: 'Z-Score = How Many Standard Deviations Away',
            body: 'Scored 85 on a test with Mean 75 and $\\sigma = 5$? Your $z = (85 - 75)/5 = +2.0$ (two standard deviations above average—top 2.5%!)',
            mathTex: 'z = \\frac{x - \\mu}{\\sigma}',
            visualHint: 'Z-scores let you compare apples (SAT) to oranges (ACT) on one universal ruler!',
          },
        ],
        misconception: {
          myth: 'In a Normal distribution, a value with z = 0 is the lowest score (0%).',
          truth: 'A Z-score of 0 sits dead-center at the Mean—putting you at the 50th percentile (half below, half above)!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Area Under the Curve = Probability',
        realLifeSetting: 'Shaded Density Lab',
        summaryByDepth: {
          story:
            'The entire Bell Curve holds 100% (1.0) total probability. Shade between any two Z-scores to read the exact percentage landing in that zone!',
          visual:
            'Changing $\\mu$ slides the bell left/right; shrinking $\\sigma$ squeezes it tall and narrow while keeping total area locked at 1.0.',
          formal:
            'Total probability conservation $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$ links variance inverse-squarely to peak height.',
        },
        steps: [
          {
            heading: 'Symmetry Halves the Tails',
            body: 'Because 95% sits inside $[-2\\sigma, +2\\sigma]$, the remaining 5% splits symmetrically: 2.5% in the left tail and 2.5% in the right tail!',
            mathTex: 'P(Z > 2) \\approx \\frac{100\\% - 95\\%}{2} = 2.5\\%',
            visualHint: 'Mirror symmetry around z = 0 solves tail questions in seconds!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Standardization Blueprint',
        realLifeSetting: 'Quality Control Lab',
        summaryByDepth: {
          story:
            'Convert raw measurements into universal Z-units to spot rare outliers ($|z| > 2$) instantly.',
          visual:
            'Standardizing centers every dataset at $0$ and scales its spread to $1$.',
          formal:
            'Central Limit Theorem explains why sample means $\\bar{X}_n$ approach $N(\\mu, \\sigma/\\sqrt{n})$ regardless of population skewness.',
        },
        keyFormulaTex: 'z = \\frac{x - \\mu}{\\sigma}',
        symbolGuide: [
          { symbol: '\\mu', meaning: 'Population Mean (center peak of the bell)' },
          { symbol: '\\sigma', meaning: 'Standard Deviation (typical spread around the peak)' },
        ],
        steps: [
          {
            heading: 'Compare Two Different Exams',
            body: 'Exam A ($z = +1.5$) beats Exam B ($z = +1.0$) relative to peers even if raw scores had different scales!',
            visualHint: 'Higher Z-score = farther above the crowd!',
          },
        ],
      },
    ],
    labType: 'data-probability',
    labVariant: 'normal',
    labIntro:
      'Drop Galton Beads onto a Bell Curve and drag the $[z_1, z_2]$ probability scanner! Inspect live shaded areas for 68%, 95%, and 99.7% intervals.',
    discoveryQuests: [
      {
        id: 'g12-norm-q1',
        prompt: 'Set the interval to $[-1\\sigma, +1\\sigma]$ and verify the shaded Bell Curve area is ~68.3%!',
        hint: 'Slide z₁ = -1.0 and z₂ = +1.0.',
        xpReward: 55,
      },
      {
        id: 'g12-norm-q2',
        prompt: 'Launch the Galton Bead Dropper (100+ beads) to watch falling beads naturally pile into a Bell Curve!',
        hint: 'Click "Drop 150 Beads" in the Galton simulator.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g12-norm-c1',
        type: 'numeric-input',
        title: 'Compute the Z-Score',
        prompt:
          'Bolt lengths are normally distributed with mean $\\mu = 50$ mm and standard deviation $\\sigma = 2$ mm. What is the Z-score of a 54 mm bolt?',
        mathTex: 'z = \\frac{54 - 50}{2} = ?',
        answer: 2,
        hints: [
          'Subtract the mean: 54 - 50 = 4 mm above average.',
          'Divide by standard deviation σ = 2.',
        ],
        explanation: 'z = (54 - 50) / 2 = 4 / 2 = +2.0.',
      },
      {
        id: 'g12-norm-c2',
        type: 'numeric-input',
        title: 'Right-Tail Percentile',
        prompt:
          'Using the 68–95–99.7% rule, roughly what PERCENT (%) of scores lie ABOVE $z = +2$ (more than 2 standard deviations above the mean)?',
        answer: 2.5,
        tolerance: 0.3,
        unit: '%',
        hints: [
          '95% of all data lies INSIDE [-2, +2], leaving 5% outside.',
          'Split that remaining 5% equally between the left tail and right tail!',
        ],
        explanation: '(100% - 95%) / 2 = 2.5% in the upper tail above z = +2.',
      },
      {
        id: 'g12-norm-c3',
        type: 'scenario-choice',
        title: 'Who Ranked Higher?',
        prompt:
          'Noah scored 88 on Test A ($\\mu = 80, \\sigma = 8$). Maya scored 74 on Test B ($\\mu = 62, \\sigma = 6$). Relative to their classes, who performed better?',
        options: [
          { label: 'Maya (z = +2.0 vs. Noah’s z = +1.0)', feedback: 'Yes! Maya sits 2 full standard deviations above average, while Noah is 1 above.' },
          { label: 'Noah because 88 > 74', feedback: 'Raw scores come from different tests with different means—compare Z-scores!' },
          { label: 'They tied identically', feedback: 'Compute (88-80)/8 = 1.0 vs. (74-62)/6 = 2.0!' },
          { label: 'Cannot compare without knowing class size', feedback: 'Z-scores standardize both scores cleanly.' },
        ],
        correctIndex: 0,
        hints: [
          'Compute z = (score - μ) / σ for both students.',
          'Noah: (88-80)/8 = 1. Maya: (74-62)/6 = 2.',
        ],
      },
    ],
    mapCoord: { col: 14, row: 3 },
  },
  {
    id: 'g12-limits-continuity',
    title: 'Limits & Continuity',
    shortTitle: 'Limits',
    gradeLabel: 'Grade 12',
    gradeOrder: 15,
    realmId: 'infinity-observatory',
    stageId: 'abstract-architects',
    strand: 'algebra-functions',
    tagline: 'A limit ignores what happens AT the hole—it watches where BOTH sides aim as you zoom infinitely close!',
    realWorldHook: 'Speedometer reading at an exact instant, camera zoom on a pixel gap, and continuous bridges.',
    prerequisites: ['g9-quadratics', 'g11-exp-log', 'g11-unit-circle-waves'],
    crossLinks: [
      {
        targetId: 'g12-derivatives',
        label: 'Limits Unlock Instantaneous Slope (Derivatives)',
        explanation: 'Taking $\\lim_{\\Delta x \\to 0} \\frac{f(x+\\Delta x)-f(x)}{\\Delta x}$ solves Zeno’s paradox of motion!',
      },
      {
        targetId: 'g11-exp-log',
        label: 'Continuous Interest Limit Defines e',
        explanation: 'As compounding steps $n \\to \\infty$, $(1 + 1/n)^n$ converges smoothly to Euler’s number $e \\approx 2.71828$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'The Missing Bridge Plank',
        realLifeSetting: 'Observatory Skybridge',
        summaryByDepth: {
          story:
            'Walk toward a missing plank at $x = 2$ from the left AND from the right. Even though there is a hollow hole right AT $x = 2$ ($f(2)$ is undefined!), both walkers clearly aim straight at height $y = 4$! That target height IS the Limit!',
          visual:
            'A limit $\\lim_{x \\to a} f(x) = L$ exists whenever the left-hand approach and right-hand approach converge to the exact same value $L$—regardless of $f(a)$.',
          formal:
            '$\\lim_{x \\to a} f(x) = L$ iff $\\forall \\varepsilon > 0,\\ \\exists \\delta > 0$ such that $0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon$; continuity requires $\\lim_{x\\to a} f(x) = f(a)$.',
        },
        steps: [
          {
            heading: 'Hole vs. Jump Discontinuity',
            body: 'At a removable hole, left & right sides meet at the same height (Limit EXISTS!). At a cliff jump, left approaches 2 while right approaches 5 (Limit DOES NOT EXIST!).',
            mathTex: '\\lim_{x\\to a^-} f(x) = \\lim_{x\\to a^+} f(x) \\implies \\text{Limit Exists}',
            visualHint: 'Do your left finger and right finger meet at the same spot on the bridge?',
          },
          {
            heading: 'Cancel Holes With Factoring!',
            body: 'Plug $x = 2$ into $\\frac{x^2 - 4}{x - 2}$ and you get $0/0$! Factor top into $(x-2)(x+2)$ and cancel $(x-2)$ away from $x = 2$: it equals $x + 2 \\to 4$!',
            mathTex: '\\lim_{x\\to 2} \\frac{x^2-4}{x-2} = \\lim_{x\\to 2}(x+2) = 4',
            visualHint: '0/0 means "Hidden algebraic factor waiting to cancel!"',
          },
        ],
        misconception: {
          myth: 'If f(a) is undefined (a hole in the graph), the limit at x = a cannot exist.',
          truth: 'Limits NEVER touch x = a! They only ask where the curve is HEADING as x gets arbitrarily close to a.',
        },
      },
      {
        lens: 'visual-pattern',
        title: '50× Microscope Zoom Lab',
        realLifeSetting: 'Infinity Microscope',
        summaryByDepth: {
          story:
            'Crank the microscope zoom from 1× up to 50× around $x = 2$! Watch the left blue bead and right amber bead squeeze closer and closer toward the exact glowing target height.',
          visual:
            'Interactive zooming makes the $\\varepsilon$-$\\delta$ window tangible: shrinking $\\delta$ traps $f(x)$ inside a tight horizontal $\\varepsilon$-band.',
          formal:
            'Nested neighborhood contraction visualizes Cauchy/Weierstrass limit convergence.',
        },
        steps: [
          {
            heading: 'Three Checks for Continuity',
            body: 'Continuous at $a$ = (1) $f(a)$ exists, (2) Limit exists, and (3) They match! No holes, no jumps, no cliffs.',
            visualHint: 'Draw the curve without lifting your pen off the paper!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Indeterminate 0/0 Toolkit',
        realLifeSetting: 'Calculus Launchpad',
        summaryByDepth: {
          story:
            'Direct substitution works immediately whenever the denominator isn’t zero! When $0/0$ pops up, factor, rationalize, or simplify first.',
          visual:
            'End-behavior limits ($x \\to \\infty$) reveal horizontal asymptotes.',
          formal:
            'Limit laws distribute over $+, -, \\times, \\div$ (when denominator limit $\\neq 0$) and compositions of continuous functions.',
        },
        keyFormulaTex: '\\lim_{x\\to a} f(x) = L \\iff \\lim_{x\\to a^-} f(x) = \\lim_{x\\to a^+} f(x) = L',
        symbolGuide: [
          { symbol: 'x \\to a^-', meaning: 'Approaching a from the left (slightly smaller values)' },
          { symbol: 'x \\to a^+', meaning: 'Approaching a from the right (slightly larger values)' },
        ],
        steps: [
          {
            heading: 'Never Declare 0/0 Equal to 1 or 0!',
            body: '$0/0$ is indeterminate—meaning the true limit could be $4$, $0$, $\\infty$, or anything until simplified!',
            visualHint: '0/0 is a green light to do algebra, not a final answer!',
          },
        ],
      },
    ],
    labType: 'calculus-3d',
    labVariant: 'limits',
    labIntro:
      'Peer through the 50× Infinity Microscope! Switch between a Removable Hole, Step Jump, and Asymptote, squeeze $\\Delta x$ toward zero, and watch left/right probes converge.',
    discoveryQuests: [
      {
        id: 'g12-lim-q1',
        prompt: 'In Removable Hole mode, zoom in ($\ge 20\\times$) and squeeze $\\delta$ below $0.1$ to verify both sides approach $y = 4.00$ despite the hole!',
        hint: 'Set Zoom ≥ 20× and Approach δ ≤ 0.1 in Hole mode.',
        xpReward: 55,
      },
      {
        id: 'g12-lim-q2',
        prompt: 'Switch to "Step Jump" mode to observe left limit ≠ right limit (Limit Does Not Exist!).',
        hint: 'Click the "Step Jump" mode button.',
        xpReward: 55,
      },
    ],
    challenges: [
      {
        id: 'g12-lim-c1',
        type: 'numeric-input',
        title: 'Fill the Removable Hole',
        prompt:
          'At $x = 3$, the function $f(x) = \\frac{x^2 - 9}{x - 3}$ has a tiny hole ($0/0$). What value does $\\lim_{x\\to 3} f(x)$ approach?',
        mathTex: '\\lim_{x\\to 3}\\frac{x^2 - 9}{x - 3} = ?',
        answer: 6,
        hints: [
          'Factor the numerator using difference of squares: (x - 3)(x + 3).',
          'Cancel (x - 3) for x ≠ 3, then plug x = 3 into (x + 3)!',
        ],
        explanation: 'Factoring gives (x - 3)(x + 3)/(x - 3) = x + 3 (for x ≠ 3), which approaches 3 + 3 = 6!',
      },
      {
        id: 'g12-lim-c2',
        type: 'scenario-choice',
        title: 'Missing Plank vs. Cliff Jump',
        prompt:
          'As $x$ approaches $5$ from the LEFT, $f(x) \\to 2$. As $x$ approaches $5$ from the RIGHT, $f(x) \\to 7$. What is $\\lim_{x\\to 5} f(x)$?',
        options: [
          { label: 'Does Not Exist (left and right approaches disagree)', feedback: 'Correct! For a two-sided limit to exist, both sides must meet at the exact same value.' },
          { label: '4.5 (the average of 2 and 7)', feedback: 'Limits never average two mismatched sides—they either meet or fail to exist!' },
          { label: '7 (use the right side)', feedback: 'Both left and right sides have equal say!' },
          { label: '2 (use the left side)', feedback: 'Only the one-sided left limit equals 2; the overall limit does not exist.' },
        ],
        correctIndex: 0,
        hints: [
          'Check if left-hand limit equals right-hand limit.',
          'Does 2 equal 7?',
        ],
      },
      {
        id: 'g12-lim-c3',
        type: 'numeric-input',
        title: 'Friendly Direct Substitution',
        prompt: 'Compute $\\lim_{x \\to 2} (3x^2 - 1)$.',
        answer: 11,
        hints: [
          '3x² - 1 is a smooth polynomial with no holes or jumps!',
          'Plug x = 2 directly in: 3(2²) - 1.',
        ],
        explanation: 'Because 3x² - 1 is continuous everywhere, plug x = 2 in: 3(4) - 1 = 11.',
      },
    ],
    mapCoord: { col: 14, row: 1 },
  },
  {
    id: 'g12-derivatives',
    title: 'Derivatives & Instantaneous Change',
    shortTitle: 'Derivatives',
    gradeLabel: 'Grade 12',
    gradeOrder: 16,
    realmId: 'infinity-observatory',
    stageId: 'abstract-architects',
    strand: 'algebra-functions',
    tagline: 'Shrink the gap Δx toward zero and a two-point secant line snaps into the exact tangent speedometer!',
    realWorldHook: 'Car speedometers, rocket acceleration, maximizing profit/area, and neural network training!',
    prerequisites: ['g8-slope-linear', 'g12-limits-continuity'],
    crossLinks: [
      {
        targetId: 'g12-integrals',
        label: 'Derivatives & Integrals Are Exact Opposites!',
        explanation: 'Taking the slope of accumulated area gives back the original curve—the Fundamental Theorem of Calculus!',
      },
      {
        targetId: 'g9-quadratics',
        label: 'Derivative = 0 Finds Parabola Peaks Instantly',
        explanation: 'Setting $f\'(x) = 2ax + b = 0$ immediately recovers the vertex formula $x = -b/(2a)$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Speed Camera vs. Average Trip Speed',
        realLifeSetting: 'Observatory Hyperloop',
        summaryByDepth: {
          story:
            'Driving 120 miles in 2 hours averages 60 mph—yet a speed camera flashes you going 75 mph at one exact instant! Shrinking the time window $\\Delta t \\to 0$ turns average secant slope into your instantaneous speedometer reading: the Derivative $f\'(x)$!',
          visual:
            'As $\\Delta x \\to 0$, the secant chord connecting $(x, f(x))$ and $(x+\\Delta x, f(x+\\Delta x))$ pivots into the glowing tangent line kissing the curve at one point.',
          formal:
            'The derivative $f\'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$ measures instantaneous linear approximation slope: $f(x+dx) \\approx f(x) + f\'(x)\\,dx$.',
        },
        steps: [
          {
            heading: 'Zoom In Until Curves Look Straight',
            body: 'Just like Earth looks flat when you stand on it, ANY smooth curve looks like a straight line under extreme zoom—the slope of that line is $f\'(x)$!',
            mathTex: 'f\'(x) = \\lim_{\\Delta x \\to 0} \\frac{f(x + \\Delta x) - f(x)}{\\Delta x}',
            visualHint: 'Local linearity: smooth curves are straight lines in miniature!',
          },
          {
            heading: 'The Power Rule Shortcut',
            body: 'Drop the exponent down front and subtract 1 from the exponent: $\\frac{d}{dx}(x^n) = n x^{n-1}$! So $x^3$ becomes $3x^2$!',
            mathTex: '\\frac{d}{dx}(x^n) = n x^{n-1}',
            visualHint: 'Constants (flat lines) have derivative 0; linear $mx+b$ has derivative $m$!',
          },
        ],
        misconception: {
          myth: 'Where a curve crosses zero ($f(x) = 0$), its derivative must also be zero.',
          truth: 'A ball can cross ground level moving super fast ($f=0$, $f\'\\neq 0$), whereas at its highest peak $f$ is tall while $f\' = 0$!',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Synchronized Curve & Slope-O-Meter',
        realLifeSetting: 'Calculus Telemetry Deck',
        summaryByDepth: {
          story:
            'Watch the top graph trace $f(x)$ while the bottom graph plots the live slope $f\'(x)$! Every time $f(x)$ hits a peak or valley (flat tangent!), $f\'(x)$ crosses ZERO!',
          visual:
            'Positive slope $\\implies f\'(x) > 0$; horizontal tangent $\\implies f\'(x) = 0$; downhill $\\implies f\'(x) < 0$.',
          formal:
            'Fermat’s interior extremum theorem guarantees $f\'(c) = 0$ at smooth local maxima and minima.',
        },
        steps: [
          {
            heading: 'Find Peaks Without Guessing',
            body: 'For $f(x) = -x^2 + 6x$, derivative $f\'(x) = -2x + 6 = 0 \\implies x = 3$ is the exact peak!',
            mathTex: 'f\'(x) = -2x + 6 = 0 \\implies x = 3',
            visualHint: 'Where the tangent needle sits dead flat, you found an optimum!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'Chain Rule & Optimization',
        realLifeSetting: 'AI Gradient Descent',
        summaryByDepth: {
          story:
            'Machine Learning trains AI by sliding downhill opposite the derivative slope (Gradient Descent) until loss reaches a minimum!',
          visual:
            'Derivative rules (Power, Product, Chain) let us differentiate any composite function analytically.',
          formal:
            'Chain Rule: $(f \\circ g)\'(x) = f\'(g(x))\\cdot g\'(x)$; Product Rule: $(uv)\' = u\'v + uv\'$.',
        },
        keyFormulaTex: 'f\'(x) = \\lim_{h \\to 0}\\frac{f(x+h)-f(x)}{h}, \\qquad \\frac{d}{dx}(x^n) = nx^{n-1}',
        symbolGuide: [
          { symbol: 'f\'(x)', meaning: 'Instantaneous slope / rate of change at x' },
          { symbol: '\\Delta x', meaning: 'Shrinking step gap pulling secant into tangent' },
        ],
        steps: [
          {
            heading: 'Connect Slope to Acceleration',
            body: 'Position $s(t)$ → Velocity $v(t) = s\'(t)$ → Acceleration $a(t) = v\'(t)$!',
            visualHint: 'Take the derivative twice to go from location to G-force!',
          },
        ],
      },
    ],
    labType: 'calculus-3d',
    labVariant: 'derivatives',
    labIntro:
      'Slide $\\Delta x$ from $2.0$ down to $0.01$ to snap the Secant chord onto the glowing golden Tangent Line! Drag $x_0$ along $x^2$, $x^3 - 3x$, or $\\sin x$ and watch the live $f\'(x)$ graph below.',
    discoveryQuests: [
      {
        id: 'g12-deriv-q1',
        prompt: 'Shrink $\\Delta x \\le 0.05$ to snap the Secant Line onto the true Tangent Line!',
        hint: 'Drag the Δx Step slider all the way down to 0.01–0.05.',
        xpReward: 55,
      },
      {
        id: 'g12-deriv-q2',
        prompt: 'Find a stationary peak or valley where $|f\'(x_0)| \\le 0.15$ (horizontal tangent)!',
        hint: 'On f(x) = x², drag x₀ to 0; on x³ - 3x, drag x₀ to -1 or +1!',
        xpReward: 60,
      },
    ],
    challenges: [
      {
        id: 'g12-deriv-c1',
        type: 'numeric-input',
        title: 'Power Rule Speedometer',
        prompt:
          'A rover’s position is $s(t) = 3t^2 + 2t$. Using the Power Rule, what is its instantaneous velocity $s\'(t)$ at $t = 4$ seconds?',
        mathTex: 's\'(t) = 6t + 2 \\quad\\text{at } t = 4',
        answer: 26,
        unit: 'm/s',
        hints: [
          'Derivative of 3t² is 6t; derivative of 2t is 2.',
          'Plug t = 4 into 6t + 2.',
        ],
        explanation: 's\'(t) = 6t + 2, so at t = 4, s\'(4) = 6(4) + 2 = 26 m/s.',
      },
      {
        id: 'g12-deriv-c2',
        type: 'interactive-target',
        title: 'Find the Peak Where Slope = 0',
        prompt:
          'For $f(x) = -x^2 + 6x$, adjust $x_0$ until the tangent slope $f\'(x_0) = -2x_0 + 6$ reaches $0$ (maximum height)!',
        sliderLabel: 'Position x₀',
        min: 0,
        max: 6,
        step: 0.5,
        initial: 0.5,
        target: 3,
        tolerance: 0.1,
        visualMode: 'tangent-slope',
        hints: [
          'Set -2x₀ + 6 = 0.',
          'x₀ = 3 gives slope 0 right at the parabola’s summit!',
        ],
        explanation: 'At x₀ = 3, f\'(3) = -2(3) + 6 = 0, locating the global maximum!',
      },
      {
        id: 'g12-deriv-c3',
        type: 'scenario-choice',
        title: 'Secant vs. Tangent',
        prompt: 'Geometrically, what happens as $\\Delta x \\to 0$ in $\\frac{f(x+\\Delta x)-f(x)}{\\Delta x}$?',
        options: [
          { label: 'The two-point secant line pivots into the one-point tangent line at x', feedback: 'Yes! Average slope over [x, x+Δx] becomes instantaneous tangent slope at x!' },
          { label: 'The slope always drops to 0', feedback: 'Only the denominator Δx goes to 0; the numerator Δy shrinks proportionally so Δy/Δx approaches the curve’s steepness!' },
          { label: 'It measures the area under the curve', feedback: 'Area under the curve is the Integral; Derivative measures slope!' },
          { label: 'The curve turns into a horizontal line', feedback: 'The curve doesn’t change—your zoom focuses onto its local tangent line.' },
        ],
        correctIndex: 0,
        hints: [
          'Picture the second point sliding closer and closer to the first point on the curve.',
          'The chord touching two points becomes a line touching one point tangentially.',
        ],
      },
    ],
    mapCoord: { col: 15, row: 1 },
  },
  {
    id: 'g12-integrals',
    title: 'Integrals & 3D Solids of Revolution',
    shortTitle: 'Integrals',
    gradeLabel: 'Grade 12',
    gradeOrder: 16,
    realmId: 'infinity-observatory',
    stageId: 'abstract-architects',
    strand: 'algebra-functions',
    tagline: 'Slice curvy regions into infinitely thin bars—and spin them in 3D to sculpt exact volumes!',
    realWorldHook: 'Distance traveled from speedometer data, rocket fuel burned, and 3D CAD turbine blades.',
    prerequisites: ['g3-area-perimeter', 'g10-3d-solids-surface', 'g12-derivatives'],
    crossLinks: [
      {
        targetId: 'g3-area-perimeter',
        label: 'Full-Circle K–12 Unity: Area Tiles → Integrals!',
        explanation: 'Counting flat unit squares in Grade 3 grows into summing infinitely thin $f(x)\\,dx$ rectangles in Grade 12!',
      },
      {
        targetId: 'g12-derivatives',
        label: 'Fundamental Theorem of Calculus',
        explanation: 'Integrating is the exact inverse of differentiating: $\\int_a^b f\'(x)\\,dx = f(b) - f(a)$!',
      },
    ],
    approaches: [
      {
        lens: 'everyday',
        title: 'Adding Up Speedometer Slices',
        realLifeSetting: 'Spacecraft Telemetry',
        summaryByDepth: {
          story:
            'If a rocket flies at changing speeds, how far did it travel? Chop time into tiny 1-second slices, multiply each slice’s speed × width (a rectangle!), and add them all! Shrink slice width $dx \\to 0$ and the jagged staircase becomes the exact Integral $\\int_a^b v(t)\\,dt$!',
          visual:
            'Riemann sums pack $n$ rectangles under $y = f(x)$; as $n \\to \\infty$, stair-step error vanishes into the exact area—and spinning those bars $360^\\circ$ builds 3D Solids of Revolution!',
          formal:
            'Riemann integral $\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty}\\sum_{i=1}^n f(x_i^*)\\Delta x$; Fundamental Theorem of Calculus evaluates it via any antiderivative $F$: $\\int_a^b f(x)\\,dx = F(b) - F(a)$.',
        },
        steps: [
          {
            heading: 'Reverse the Power Rule (Antiderivative)',
            body: 'To undo derivatives, ADD 1 to the exponent and divide by the new exponent: $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$!',
            mathTex: '\\int x^2\\,dx = \\frac{x^3}{3} + C',
            visualHint: 'Check by differentiating $\\frac{x^3}{3}$: the 3 drops down and cancels, returning $x^2$!',
          },
          {
            heading: 'Fundamental Theorem Magic',
            body: 'Instead of summing 1,000 rectangles, just subtract endpoints of the antiderivative: $\\int_0^3 x^2\\,dx = \\frac{3^3}{3} - \\frac{0^3}{3} = 9$!',
            mathTex: '\\int_0^3 x^2\\,dx = \\left.\\frac{x^3}{3}\\right|_0^3 = 9',
            visualHint: 'Total change equals the sum of all tiny changes!',
          },
        ],
        misconception: {
          myth: 'Definite integrals only measure positive unsigned area, even when the curve dips below the x-axis.',
          truth: 'A definite integral measures SIGNED net accumulation! Areas below the x-axis contribute negative values (like backing up in reverse).',
        },
      },
      {
        lens: 'visual-pattern',
        title: 'Spinning Curves Into 3D Vases',
        realLifeSetting: '3D Lathe Studio',
        summaryByDepth: {
          story:
            'Take any slice rectangle of height $r = f(x)$ and spin it $360^\\circ$ around the x-axis—it sweeps out a flat circular coin of volume $\\pi r^2\\,dx$! Stack all coins to sculpt a glowing 3D vase!',
          visual:
            'Disk Method volume $V = \\pi \\int_a^b [f(x)]^2\\,dx$ bridges 2D integrals straight into 3D Cavalieri slices.',
          formal:
            'Integrating cross-sectional disk areas $A(x) = \\pi [f(x)]^2$ computes exact volumes of revolution.',
        },
        steps: [
          {
            heading: 'From 2D Bar to 3D Coin',
            body: 'Each Riemann bar becomes a spinning disk of radius $f(x)$ and thickness $\\Delta x$.',
            mathTex: 'V = \\int_a^b \\pi [f(x)]^2\\,dx',
            visualHint: 'Watch the 3D lathe sweep from $0^\\circ$ to $360^\\circ$ in the Lab!',
          },
        ],
      },
      {
        lens: 'math-blueprint',
        title: 'The Grand K–12 Synthesis',
        realLifeSetting: 'Infinity Apex',
        summaryByDepth: {
          story:
            'Look back at your whole journey: Grade 3 counted unit tiles ($l \\times w$); Grade 5 stacked layers ($Bh$); Grade 10 sliced Cavalieri disks; Grade 12 unifies ALL of them with $\\int$!',
          visual:
            'Derivatives and Integrals close the grand circle of Mathematics.',
          formal:
            'FTC Part I: $\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$; FTC Part II: $\\int_a^b F\'(x)\\,dx = F(b) - F(a)$.',
        },
        keyFormulaTex: '\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad V_{\\text{rev}} = \\pi\\int_a^b [f(x)]^2\\,dx',
        symbolGuide: [
          { symbol: '\\int_a^b', meaning: 'Elongated "S" for Sum — continuous accumulation from a to b' },
          { symbol: 'dx', meaning: 'Infinitesimally thin horizontal slice width' },
        ],
        steps: [
          {
            heading: 'Don’t Forget + C for Indefinite Integrals',
            body: 'Because the derivative of any constant is 0, antiderivatives carry $+ C$ until endpoints $[a, b]$ cancel it out!',
            visualHint: 'Endpoints subtract $(F(b)+C) - (F(a)+C)$, canceling C cleanly.',
          },
        ],
      },
    ],
    labType: 'calculus-3d',
    labVariant: 'integrals',
    labIntro:
      'Pack Riemann Sum rectangles ($n = 2 \\to 64$) under curves and watch error vanish—then switch to **3D Solid of Revolution** to spin $y = f(x)$ into a glowing 3D WebGL vase!',
    discoveryQuests: [
      {
        id: 'g12-int-q1',
        prompt: 'Increase Riemann Rectangles to $n \\ge 40$ to see the Midpoint sum lock tightly onto the exact integral!',
        hint: 'Drag the Rectangles (n) slider to 40+.',
        xpReward: 55,
      },
      {
        id: 'g12-int-q2',
        prompt: 'Enable the "3D Solid of Revolution" mode and sweep the Revolution Angle past $270^\\circ$!',
        hint: 'Click the "3D Solid of Revolution" toggle and drag the Sweep Angle slider.',
        xpReward: 65,
      },
    ],
    challenges: [
      {
        id: 'g12-int-c1',
        type: 'numeric-input',
        title: 'Area Under the Parabola',
        prompt:
          'Using the Fundamental Theorem of Calculus ($\\int x^2\\,dx = \\frac{x^3}{3}$), compute the exact area under $y = x^2$ from $x = 0$ to $x = 3$.',
        mathTex: '\\int_0^3 x^2\\,dx = \\left.\\frac{x^3}{3}\\right|_0^3 = ?',
        answer: 9,
        hints: [
          'Evaluate x³/3 at top endpoint x = 3.',
          '3³ / 3 = 27 / 3.',
        ],
        explanation: '3³/3 - 0³/3 = 27/3 = 9 square units.',
      },
      {
        id: 'g12-int-c2',
        type: 'numeric-input',
        title: 'Signed Net Accumulation',
        prompt:
          'A velocity curve has $+10$ square units of area ABOVE the x-axis from $t = 0..2$ and $4$ square units BELOW the x-axis from $t = 2..3$. What is the net integral $\\int_0^3 v(t)\\,dt$?',
        answer: 6,
        hints: [
          'Area above the x-axis adds (+10); area below subtracts (-4).',
          '10 - 4 = ?',
        ],
        explanation: 'Signed net area = +10 + (-4) = 6 units forward.',
      },
      {
        id: 'g12-int-c3',
        type: 'scenario-choice',
        title: 'Spinning a 3D Cone by Integration',
        prompt:
          'If you revolve the straight line $y = x$ (from $x = 0$ to $x = 3$) $360^\\circ$ around the x-axis, what 3D solid is sculpted?',
        options: [
          { label: 'A 3D Cone of radius 3 and height 3', feedback: 'Yes! And V = π∫₀³ x² dx = π(9) = (1/3)π(3²)(3)—re-proving the 1/3 Cone formula!' },
          { label: 'A flat Cylinder', feedback: 'A cylinder comes from revolving a flat horizontal line y = r, whereas y = x slopes to a tip at 0!' },
          { label: 'A Sphere', feedback: 'A sphere comes from revolving a semicircle √(r² - x²).' },
          { label: 'A Cube', feedback: 'Revolving around an axis always produces circular cross-sections!' },
        ],
        correctIndex: 0,
        hints: [
          'At x = 0, radius = 0 (a pointy tip). At x = 3, radius = 3.',
          'What 3D solid grows linearly from a pointy tip to a circular base?',
        ],
      },
    ],
    mapCoord: { col: 15, row: 2 },
  },
];
