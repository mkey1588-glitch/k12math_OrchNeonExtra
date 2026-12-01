import { expect, Page, test } from '@playwright/test';

async function openFractionsTrial(page: Page) {
  await page.getByRole('button', { name: /Concrete Builders/i }).click();
  await page.getByLabel('Search concepts').fill('Fractions as Fair Shares');
  await page.getByRole('button', { name: /Fractions as Fair Shares/i }).first().click();
  await page.getByRole('button', { name: /Enter Concept Studio/i }).click();
  await page.getByRole('tab', { name: /Trial Arena/i }).click();
}

async function openRatiosTrial(page: Page, mobile = false) {
  await page.getByRole('button', { name: /Pattern Navigators/i }).click();
  await page.getByLabel('Search concepts').fill('Ratios & Unit Rates');
  await page.getByRole('button', { name: /Ratios & Unit Rates/i }).first().click();
  await page
    .getByRole('button', { name: mobile ? /Open Studio/i : /Enter Concept Studio/i })
    .click();
  await page.getByRole('tab', { name: /Trial Arena/i }).click();
}

test.describe('AXIOMA P0 & P1 End-to-End Verification', () => {
  test('P0: hinted/corrected trial records Practice, replay gives 0 XP, fresh unhinted transfer verifies Independent Evidence across reload', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    // Start from Sunstone Forge (Concrete Builders, Grades 3-5)
    await page.getByRole('button', { name: /Concrete Builders/i }).click();

    // Search or select Fractions as Fair Shares
    await page.getByLabel('Search concepts').fill('Fractions as Fair Shares');
    await page.getByRole('button', { name: /Fractions as Fair Shares/i }).first().click();
    await page.getByRole('button', { name: /Enter Concept Studio/i }).click();

    // Enter Trial Arena
    await page.getByRole('tab', { name: /Trial Arena/i }).click();

    // Challenge 1: choose 1/6 -> misconception feedback
    await page.getByRole('button', { name: /1\/6 of Brownie B/i }).click();
    await expect(page.getByText(/More cuts mean SMALLER individual pieces/i)).toBeVisible();

    // Request hint, then correct to 1/3
    await page.getByRole('button', { name: /Need a Hint/i }).click();
    await expect(page.getByText(/Hint 1:/i)).toBeVisible();
    await page.getByRole('button', { name: /1\/3 of Brownie A/i }).click();
    await expect(page.getByTestId('question-outcome-tag')).toContainText('Recorded as Practice');

    // Challenge 2: Fuel gauge to 0.75
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByRole('slider').fill('0.75');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();

    // Challenge 3: Whole From Sixths = 6
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByLabel('Numeric answer').fill('6');
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await page.getByRole('button', { name: /Finish Trial/i }).click();

    // Must NOT display 3-star Trial Mastered
    await expect(page.getByTestId('trial-summary-heading')).toContainText('Practice Complete');
    await expect(page.getByText('Practice Stars: 2 / 3')).toBeVisible();
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute('data-status', 'practice');
    await expect(page.getByText('Equiv. Fractions')).toBeVisible();

    const xpBeforeReplay = await page.locator('header').innerText();

    // Replay Practice Trial identically (hinted Q1 -> 0 XP)
    await page.getByRole('button', { name: /Replay Practice Trial/i }).click();
    await page.getByRole('button', { name: /Need a Hint/i }).click();
    await page.getByRole('button', { name: /1\/3 of Brownie A/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByRole('slider').fill('0.75');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByLabel('Numeric answer').fill('6');
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await page.getByRole('button', { name: /Finish Trial/i }).click();

    await expect(page.getByTestId('trial-xp-earned')).toContainText('+0 XP');
    expect(await page.locator('header').innerText()).toBe(xpBeforeReplay);

    // Fresh unhinted transfer comparison
    await page.getByRole('button', { name: /Try Fresh Unaided Comparison/i }).click();
    await expect(page.getByText(/Fresh Transfer Check/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Need a Hint/i })).toHaveCount(0);

    await page.getByRole('button', { name: /1\/4 of Flatbread A/i }).click();
    await expect(page.getByTestId('transfer-outcome-tag')).toContainText(
      'Independent Evidence Verified (+60 XP bonus)'
    );

    // Reload and confirm Independent Evidence & XP persisted with no duplicate bonus
    await page.reload();
    await page.getByRole('button', { name: /Concrete Builders/i }).click();
    await page.getByLabel('Search concepts').fill('Fractions as Fair Shares');
    await page.getByRole('button', { name: /Fractions as Fair Shares/i }).first().click();
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute(
      'data-status',
      'independent'
    );

    expect(pageErrors).toEqual([]);
  });

  test('P0: hinted vs unhinted trials differ and legacy axioma_save_v1 loads as Prior Practice with XP & Campaign intact', async ({
    page,
  }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    // 1. All-correct hinted trial on Counting & Cardinality
    await page.getByRole('button', { name: /Early Explorers/i }).click();
    await page.getByRole('button', { name: /Enter Concept Studio/i }).click();
    await page.getByRole('tab', { name: /Trial Arena/i }).click();

    await page.getByRole('button', { name: /Need a Hint/i }).click();
    await page.getByRole('button', { name: /Still 6 marbles/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByLabel('Numeric answer').fill('8');
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByRole('slider').fill('12');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();
    await page.getByRole('button', { name: /Finish Trial/i }).click();

    await expect(page.getByTestId('trial-summary-heading')).toContainText('Practice Complete');
    await expect(page.getByText('Practice Stars: 2 / 3')).toBeVisible();
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute('data-status', 'practice');

    // 2. All-correct unhinted trial on 2D & 3D Shapes
    await page.getByRole('button', { name: 'Atlas', exact: true }).click();
    await page.getByLabel('Search concepts').fill('2D & 3D Shapes');
    await page.getByRole('button', { name: /2D & 3D Shapes/i }).first().click();
    await page.getByRole('button', { name: /Enter Concept Studio/i }).click();
    await page.getByRole('tab', { name: /Trial Arena/i }).click();

    await page.getByRole('button', { name: /Still a square/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByLabel('Numeric answer').fill('6');
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByRole('button', { name: /^Cylinder$/i }).click();
    await page.getByRole('button', { name: /Finish Trial/i }).click();

    await expect(page.getByTestId('trial-summary-heading')).toContainText(
      'Independent Mastery Verified'
    );
    await expect(page.getByText('Practice Stars: 3 / 3')).toBeVisible();
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute(
      'data-status',
      'independent'
    );

    // 3. Seed legacy v1 save and verify Prior Practice + XP + Guided Path access preserved
    await page.evaluate(() => {
      localStorage.setItem(
        'axioma_save_v1',
        JSON.stringify({
          xp: 415,
          starsByConcept: { 'k-counting': 3 },
          completedQuests: { 'k-counting-q1': true },
          explorerMode: false,
          muted: false,
          cognitiveDepth: 'story',
        })
      );
    });
    await page.reload();
    await expect(page.locator('header')).toContainText('415 XP');
    await page.getByRole('button', { name: /Early Explorers/i }).click();
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute(
      'data-status',
      'legacy_practice'
    );

    // Downstream Tens & Ones should remain unlocked under Guided Path
    await page.getByLabel('Search concepts').fill('Tens & Ones');
    await page.getByRole('button', { name: /Tens & Ones/i }).first().click();
    await expect(page.getByText(/Earn 1★ on prerequisites/i)).toHaveCount(0);
  });

  test('P1: 2D Dependency Map search -> Integrals 2D Riemann & 3D Solid of Revolution consistency + WebGL fallback', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await page.getByRole('button', { name: /Enter the Living Atlas/i }).click();
    await page.getByRole('button', { name: /2D Dependency Map/i }).click();
    await page.getByLabel('Search concepts').fill('integral');
    await page.getByRole('button', { name: /Integrals & 3D Solids of Revolution/i }).first().click();
    await page.getByRole('button', { name: /Enter Concept Studio/i }).click();
    await page.getByRole('tab', { name: /Interactive Lab \/ 3D/i }).click();

    // 2D Riemann sums on x^2 with n=8
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('Approx=2.656');
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('Exact=2.667');
    await page.getByRole('button', { name: /^left$/i }).click();
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('Approx=2.188');
    await page.getByRole('button', { name: /^right$/i }).click();
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('Approx=3.188');

    // x^3 - 3x exact signed area = -2
    await page.getByRole('button', { name: /x³ - 3x/i }).click();
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('Exact=-2');

    // Switch back to x^2 and enter 3D Solid of Revolution Mode
    await page.getByRole('button', { name: /^x²$/i }).click();
    await page.getByRole('button', { name: /3D Solid of Revolution Mode/i }).click();

    // 360° -> 32π/5
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('32π/5');
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('cubic units');
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('360°');

    // 180° -> 16π/5
    await page.getByRole('button', { name: '180°' }).click();
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('16π/5');

    // 0° -> 0
    await page.getByRole('button', { name: '0°', exact: true }).click();
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('Volume=0');

    // Switch to x^3 - 3x at 360° and verify signed area vs nonnegative volume explanation
    await page.getByRole('button', { name: '360°', exact: true }).click();
    await page.getByRole('button', { name: /x³ - 3x/i }).click();
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('136π/35');
    await expect(page.getByTestId('signed-vs-volume-note')).toContainText('-2 square units');
    await expect(page.getByTestId('signed-vs-volume-note')).toContainText('nonnegative');

    expect(pageErrors).toEqual([]);
  });

  test('P1: WebGL-unavailable fallback renders accurate 3D revolution readout and axial SVG', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        type: string,
        ...args: unknown[]
      ) {
        if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
          return null;
        }
        return orig.apply(this, [type, ...args] as Parameters<typeof orig>);
      } as typeof orig;
    });

    await page.goto('/');
    await page.getByRole('button', { name: /Enter the Living Atlas/i }).click();
    await page.getByLabel('Search concepts').fill('integral');
    await page.getByRole('button', { name: /Integrals & 3D Solids of Revolution/i }).first().click();
    await page.getByRole('button', { name: /Enter Concept Studio/i }).click();
    await page.getByRole('tab', { name: /Interactive Lab \/ 3D/i }).click();
    await page.getByRole('button', { name: /3D Solid of Revolution Mode/i }).click();

    const fallback = page.getByTestId('rev-webgl-fallback');
    await expect(fallback).toBeVisible();
    await expect(fallback).toContainText('y = x², x ∈ [0, 2]');
    await expect(fallback).toContainText('32π/5');
    await expect(fallback).toContainText('cubic units');

    await page.getByRole('button', { name: '180°', exact: true }).click();
    await expect(fallback).toContainText('16π/5');

    await page.getByRole('button', { name: '0°', exact: true }).click();
    await expect(fallback).toContainText('Sweep: 0° · 0');
  });

  test('P1: 390x844 mobile viewport keyboard accessibility reaches curve, 3D toggle, and sweep angle without overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByRole('button', { name: /Enter the Living Atlas/i }).click();
    await page.getByLabel('Search concepts').fill('integral');
    await page.getByRole('button', { name: /Integrals & 3D Solids of Revolution/i }).first().click();
    await page.getByRole('button', { name: /Open Studio/i }).click();
    await page.getByRole('tab', { name: /Interactive Lab \/ 3D/i }).click();

    // Check zero horizontal overflow at 390px
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 1
    );
    expect(overflow).toBe(true);

    // Keyboard navigation: focus curve button, switch to x^3 - 3x, tab to 3D mode toggle, activate, tab to slider and adjust
    const quadBtn = page.getByRole('button', { name: /^x²$/i });
    await quadBtn.focus();
    await page.keyboard.press('Tab'); // -> x³ - 3x
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('Exact=-2');

    const toggleBtn = page.getByRole('button', { name: /3D Solid of Revolution Mode/i });
    await toggleBtn.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('rev-volume-readout')).toBeVisible();

    const sweepSlider = page.getByLabel(/Revolution Sweep Angle/i);
    await sweepSlider.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByTestId('calculus-primary-readout')).toContainText('Sweep 345°');
  });

  test('Regression: hint -> Stories & Approaches -> Trial Arena -> answer records Practice, persists across reload, and fresh transfer unlocks Independent once', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    await openFractionsTrial(page);

    // 1. Click Need a Hint? (Visual Clue) and read equal-sharing prompt
    await page.getByRole('button', { name: /Need a Hint\? \(Visual Clue\)/i }).click();
    await expect(page.getByText(/share 1 brownie equally among 3 friends or 6 friends/i)).toBeVisible();

    // 2. Switch to Stories & Approaches, then return to Trial Arena
    await page.getByRole('tab', { name: /Stories & Approaches/i }).click();
    await expect(page.getByRole('heading', { name: /Fair-Share Pizza Slices/i })).toBeVisible();
    await page.getByRole('tab', { name: /Trial Arena/i }).click();

    // Hint state must be restored immediately and 1/3 must classify as Practice (NOT First-try unaided)
    await expect(page.getByTestId('attempt-status-pill')).toContainText('Hint Used');
    await expect(page.getByText(/Hint 1:/i)).toBeVisible();

    await page.getByRole('button', { name: /1\/3 of Brownie A/i }).click();
    await expect(page.getByTestId('question-outcome-tag')).toContainText('Recorded as Practice');
    await expect(page.getByTestId('question-outcome-tag')).not.toContainText('First-try unaided');

    // 3. Complete fuel gauge (0.75) and Whole From Sixths (6)
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByRole('slider').fill('0.75');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();

    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByLabel('Numeric answer').fill('6');
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await page.getByRole('button', { name: /Finish Trial/i }).click();

    await expect(page.getByTestId('trial-summary-heading')).toContainText('Practice Complete');
    await expect(page.getByText('Practice Stars: 2 / 3')).toBeVisible();
    await expect(page.getByTestId('trial-hints-used')).toHaveText('1');
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute('data-status', 'practice');
    await expect(page.getByTestId('trial-xp-earned')).toContainText('+140 XP');
    await expect(page.locator('header')).toContainText('140 XP');

    // Reload and verify Practice status & 140 XP persist (no Independent Evidence leaked)
    await page.reload();
    await expect(page.locator('header')).toContainText('140 XP');
    await openFractionsTrial(page);
    await expect(page.getByTestId('trial-summary-heading')).toContainText('Practice Complete');
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute('data-status', 'practice');

    // Fresh unseen transfer earns Independent Evidence (+60 XP) once
    await page.getByRole('button', { name: /Try Fresh Unaided Comparison/i }).click();
    await page.getByRole('button', { name: /1\/4 of Flatbread A/i }).click();
    await expect(page.getByTestId('transfer-outcome-tag')).toContainText(
      'Independent Evidence Verified (+60 XP bonus)'
    );
    await expect(page.locator('header')).toContainText('200 XP');

    await page.reload();
    await expect(page.locator('header')).toContainText('200 XP');

    expect(pageErrors).toEqual([]);
  });

  test('Cross-tab sync, reload after hint/wrong submission, and simultaneous submission idempotency', async ({
    browser,
  }) => {
    const context = await browser.newContext();
    const page1 = await context.newPage();
    await page1.goto('/');
    await page1.evaluate(() => localStorage.clear());
    await page1.reload();

    // A. Expose hint in Tab 1, reload Tab 1, verify Practice classification
    await openFractionsTrial(page1);
    await page1.getByRole('button', { name: /Need a Hint/i }).click();
    await expect(page1.getByText(/Hint 1:/i)).toBeVisible();
    await page1.reload();
    await openFractionsTrial(page1);
    await expect(page1.getByTestId('attempt-status-pill')).toContainText('Hint Used');

    // B. Open second tab (Tab 2) on same learner profile & submit 1/3 -> must grade as Practice
    const page2 = await context.newPage();
    await page2.goto('/');
    await openFractionsTrial(page2);
    await expect(page2.getByTestId('attempt-status-pill')).toContainText('Hint Used');
    await page2.getByRole('button', { name: /1\/3 of Brownie A/i }).click();
    await expect(page2.getByTestId('question-outcome-tag')).toContainText('Recorded as Practice');

    // Finish trial on Tab 2
    await page2.getByRole('button', { name: /Next Challenge/i }).click();
    await page2.getByRole('slider').fill('0.75');
    await page2.getByRole('button', { name: /Lock In Setting/i }).click();
    await page2.getByRole('button', { name: /Next Challenge/i }).click();
    await page2.getByLabel('Numeric answer').fill('6');
    await page2.getByRole('button', { name: /Check Answer/i }).click();
    await page2.getByRole('button', { name: /Finish Trial/i }).click();
    await expect(page2.getByTestId('trial-summary-heading')).toContainText('Practice Complete');
    await expect(page2.locator('header')).toContainText('140 XP');

    // Bring Tab 1 into focus and verify simultaneous transfer submission awards +60 XP ONCE
    await page1.bringToFront();
    await expect(page1.getByTestId('trial-summary-heading')).toContainText('Practice Complete');
    await page1.getByRole('button', { name: /Try Fresh Unaided Comparison/i }).click();
    await page2.getByRole('button', { name: /Try Fresh Unaided Comparison/i }).click();

    await Promise.all([
      page1.getByRole('button', { name: /1\/4 of Flatbread A/i }).click(),
      page2.getByRole('button', { name: /1\/4 of Flatbread A/i }).click(),
    ]);

    await expect(page1.locator('header')).toContainText('200 XP');
    await page1.reload();
    await expect(page1.locator('header')).toContainText('200 XP');

    // C. Wrong answer -> leave question -> return & correct -> Practice (never independent)
    await page1.evaluate(() => localStorage.clear());
    await page1.reload();
    await openFractionsTrial(page1);
    await page1.getByRole('button', { name: /1\/6 of Brownie B/i }).click();
    await expect(page1.getByText(/More cuts mean SMALLER individual pieces/i)).toBeVisible();
    await page1.getByRole('tab', { name: /Stories & Approaches/i }).click();
    await page1.reload();
    await openFractionsTrial(page1);
    await expect(page1.getByTestId('attempt-status-pill')).toContainText('Prior Attempt Recorded');
    await page1.getByRole('button', { name: /1\/3 of Brownie A/i }).click();
    await expect(page1.getByTestId('question-outcome-tag')).toContainText('Recorded as Practice');

    await context.close();
  });

  test('Unassisted control: reading lesson and keyboard Tab navigation keep fresh item eligible for Independent Evidence', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    // Open Fractions as Fair Shares -> read Stories & Approaches first
    await page.getByRole('button', { name: /Concrete Builders/i }).click();
    await page.getByLabel('Search concepts').fill('Fractions as Fair Shares');
    await page.getByRole('button', { name: /Fractions as Fair Shares/i }).first().click();
    await page.getByRole('button', { name: /Enter Concept Studio/i }).click();
    await expect(page.getByRole('heading', { name: /Fair-Share Pizza Slices/i })).toBeVisible();

    // Enter Trial Arena, focus options & Need a Hint via keyboard Tab without clicking Hint or submitting
    await page.getByRole('tab', { name: /Trial Arena/i }).click();
    const firstOpt = page.getByRole('button', { name: /1\/3 of Brownie A/i });
    await firstOpt.focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab'); // reaches Need a Hint button via Tab without activating

    // Switch back to Stories & Approaches and return to Trial Arena
    await page.getByRole('tab', { name: /Stories & Approaches/i }).click();
    await page.getByRole('tab', { name: /Trial Arena/i }).click();
    await expect(page.getByTestId('attempt-status-pill')).toHaveCount(0);

    // Solve cleanly on first try unaided
    await page.getByRole('button', { name: /1\/3 of Brownie A/i }).click();
    await expect(page.getByTestId('question-outcome-tag')).toContainText('First-try unaided');

    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByRole('slider').fill('0.75');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();

    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByLabel('Numeric answer').fill('6');
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await page.getByRole('button', { name: /Finish Trial/i }).click();

    await expect(page.getByTestId('trial-summary-heading')).toContainText(
      'Independent Mastery Verified'
    );
    await expect(page.getByText('Practice Stars: 3 / 3')).toBeVisible();
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute(
      'data-status',
      'independent'
    );
    await expect(page.locator('header')).toContainText('230 XP');

    // Reload preserves 230 XP and Independent Evidence with zero duplicate awards
    await page.reload();
    await expect(page.locator('header')).toContainText('230 XP');
    await openFractionsTrial(page);
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute(
      'data-status',
      'independent'
    );

    expect(pageErrors).toEqual([]);
  });

  test('Grade 6 Ratios: original 9-cup & 4-scoop pass, additive-scaling feedback, hint->leave & wrong->reload persist Practice, fresh 4:7->12 & two-tab idempotency', async ({
    browser,
  }) => {
    const context = await browser.newContext();
    const page1 = await context.newPage();
    const pageErrors: string[] = [];
    page1.on('pageerror', (err) => pageErrors.push(err.message));

    await page1.goto('/');
    await page1.evaluate(() => localStorage.clear());
    await page1.reload();

    await openRatiosTrial(page1);

    // Challenge 1: Best Smoothie Deal (clean)
    await page1.getByRole('button', { name: /Stand B \(\$3\.00/i }).click();
    await expect(page1.getByTestId('question-outcome-tag')).toContainText('First-try unaided');
    await page1.getByRole('button', { name: /Next Challenge/i }).click();

    // Challenge 2: Scale the Paint Batch (3:5, yellow=15 -> 9 cups)
    // Open hint, leave to Stories & Approaches, then return before submission
    await expect(page1.getByRole('heading', { name: /Scale the Paint Batch/i })).toBeVisible();
    await page1.getByRole('button', { name: /Need a Hint\? \(Visual Clue\)/i }).click();
    await expect(page1.getByText(/Hint 1:/i)).toBeVisible();

    await page1.getByRole('tab', { name: /Stories & Approaches/i }).click();
    await expect(page1.getByRole('heading', { name: /The Harbor Paint Mixer/i })).toBeVisible();
    await page1.getByRole('tab', { name: /Trial Arena/i }).click();

    await expect(page1.getByTestId('attempt-status-pill')).toContainText('Hint Used');
    await expect(page1.getByText(/Hint 1:/i)).toBeVisible();

    // Additive-scaling wrong answer (13) receives specific explanation & persists across reload
    await page1.getByLabel(/Numeric answer/i).fill('13');
    await page1.getByRole('button', { name: /Check Answer/i }).click();
    await expect(page1.getByText(/Additive-scaling trap/i)).toBeVisible();
    await expect(page1.getByText(/Multiply both terms of 3:5 by the same factor/i)).toBeVisible();
    await expect(page1.getByTestId('attempt-practice-notice')).toBeVisible();

    await page1.reload();
    await openRatiosTrial(page1);
    await expect(page1.getByRole('heading', { name: /Scale the Paint Batch/i })).toBeVisible();
    await expect(page1.getByTestId('attempt-status-pill')).toContainText('Hint Used');

    // Original 9-cup answer passes and counts as Practice (not First-try unaided)
    await page1.getByLabel(/Numeric answer/i).fill('9');
    await page1.getByRole('button', { name: /Check Answer/i }).click();
    await expect(page1.getByTestId('question-outcome-tag')).toContainText('Recorded as Practice');
    await expect(page1.getByTestId('question-outcome-tag')).not.toContainText('First-try unaided');
    await page1.getByRole('button', { name: /Next Challenge/i }).click();

    // Challenge 3: Match the 2:3 Blend (6 Amber -> 4 Cyan)
    // Additive-scaling wrong answer (5) followed by reload remains assisted/Practice
    await expect(page1.getByRole('heading', { name: /Match the 2:3 Blend/i })).toBeVisible();
    await page1.getByRole('slider', { name: /Cyan Scoops/i }).fill('5');
    await page1.getByRole('button', { name: /Lock In Setting/i }).click();
    await expect(page1.getByText(/Additive-scaling trap/i)).toBeVisible();
    await expect(page1.getByText(/Multiply both terms of 2:3 by the same factor/i)).toBeVisible();

    await page1.reload();
    await openRatiosTrial(page1);
    await expect(page1.getByRole('heading', { name: /Match the 2:3 Blend/i })).toBeVisible();
    await expect(page1.getByTestId('attempt-status-pill')).toContainText('Prior Attempt Recorded');

    // Original 4-scoop answer passes as Practice
    await page1.getByRole('slider', { name: /Cyan Scoops/i }).fill('4');
    await page1.getByRole('button', { name: /Lock In Setting/i }).click();
    await expect(page1.getByTestId('question-outcome-tag')).toContainText('Recorded as Practice');
    await page1.getByRole('button', { name: /Finish Trial/i }).click();

    await expect(page1.getByTestId('trial-summary-heading')).toContainText(
      'Practice Complete: Ratios & Unit Rates'
    );
    await expect(page1.getByText('Practice Stars: 2 / 3')).toBeVisible();
    await expect(page1.getByTestId('evidence-badge').first()).toHaveAttribute('data-status', 'practice');
    await expect(page1.locator('header')).toContainText('140 XP');

    // Replay trial identically -> +0 XP, no Independent bonus
    await page1.getByRole('button', { name: /Replay Practice Trial/i }).click();
    await page1.getByRole('button', { name: /Stand B \(\$3\.00/i }).click();
    await page1.getByRole('button', { name: /Next Challenge/i }).click();
    await page1.getByRole('button', { name: /Need a Hint/i }).click();
    await page1.getByLabel(/Numeric answer/i).fill('9');
    await page1.getByRole('button', { name: /Check Answer/i }).click();
    await page1.getByRole('button', { name: /Next Challenge/i }).click();
    await page1.getByRole('slider', { name: /Cyan Scoops/i }).fill('4');
    await page1.getByRole('button', { name: /Lock In Setting/i }).click();
    await page1.getByRole('button', { name: /Finish Trial/i }).click();
    await expect(page1.getByTestId('trial-xp-earned')).toContainText('+0 XP');
    await expect(page1.locator('header')).toContainText('140 XP');

    // Open fresh numeric transfer (4:7 with 21 tbsp -> 12 tbsp) in TWO browser tabs and submit concurrently
    const page2 = await context.newPage();
    await page2.goto('/');
    await openRatiosTrial(page2);

    await page1.getByTestId('fresh-transfer-g6-ratio-transfer-1').click();
    await page2.getByTestId('fresh-transfer-g6-ratio-transfer-1').click();

    await page1.getByLabel(/Numeric answer/i).fill('12');
    await page2.getByLabel(/Numeric answer/i).fill('12');

    await Promise.all([
      page1.getByRole('button', { name: /Check Answer/i }).click(),
      page2.getByRole('button', { name: /Check Answer/i }).click(),
    ]);

    // +60 XP bonus awarded ONCE (140 + 60 = 200 XP), never doubled across two tabs or reload
    await expect(page1.locator('header')).toContainText('200 XP');
    await page1.reload();
    await expect(page1.locator('header')).toContainText('200 XP');
    await openRatiosTrial(page1);
    await expect(page1.getByTestId('evidence-badge').first()).toHaveAttribute(
      'data-status',
      'independent'
    );

    expect(pageErrors).toEqual([]);
    await context.close();
  });

  test('Grade 6 Ratios: interactive fresh transfer 3:4->9, used-item control, reading-without-hint control, and legacy save migration', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    // A. Used-item control on interactive transfer (3:4 with 12 oz Mango -> 9 oz Lime; additive trap 11)
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    await openRatiosTrial(page);
    await page.getByRole('button', { name: /Need a Hint/i }).click();
    await page.getByRole('button', { name: /Stand B \(\$3\.00/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByLabel(/Numeric answer/i).fill('9');
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByRole('slider', { name: /Cyan Scoops/i }).fill('4');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();
    await page.getByRole('button', { name: /Finish Trial/i }).click();
    await expect(page.locator('header')).toContainText('140 XP');

    // Open interactive transfer, fail with additive scaling (11), reload, verify marked Used (Practice Only)
    await page.getByTestId('fresh-transfer-g6-ratio-transfer-2').click();
    await page.getByRole('slider', { name: /Lime Juice \(oz\)/i }).fill('11');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();
    await expect(page.getByText(/Additive-scaling trap/i)).toBeVisible();
    await expect(page.getByTestId('attempt-practice-notice')).toBeVisible();

    await page.reload();
    await openRatiosTrial(page);
    await expect(page.getByTestId('fresh-transfer-g6-ratio-transfer-2')).toHaveCount(0);
    await expect(page.getByTestId('used-transfer-g6-ratio-transfer-2')).toBeVisible();

    // Reopen used interactive transfer and submit 9 -> stays Practice with 0 extra XP
    await page.getByTestId('used-transfer-g6-ratio-transfer-2').click();
    await expect(page.getByTestId('attempt-status-pill')).toContainText('Prior Attempt Recorded');
    await page.getByRole('slider', { name: /Lime Juice \(oz\)/i }).fill('9');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();
    await expect(page.getByTestId('transfer-outcome-tag')).toContainText('Recorded as Practice');
    await expect(page.locator('header')).toContainText('140 XP');
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute('data-status', 'practice');

    // B. Clean interactive transfer verification + reading without submitting preserves eligibility
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await openRatiosTrial(page);
    await page.getByRole('button', { name: /Need a Hint/i }).click();
    await page.getByRole('button', { name: /Stand B \(\$3\.00/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByLabel(/Numeric answer/i).fill('9');
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByRole('slider', { name: /Cyan Scoops/i }).fill('4');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();
    await page.getByRole('button', { name: /Finish Trial/i }).click();

    // Open fresh interactive transfer, read without submitting, leave, reopen -> still fresh & eligible!
    await page.getByTestId('fresh-transfer-g6-ratio-transfer-2').click();
    await expect(page.getByRole('heading', { name: /Match the 3:4 Citrus Punch/i })).toBeVisible();
    await page.getByRole('button', { name: /Back to Summary/i }).click();
    await expect(page.getByTestId('fresh-transfer-g6-ratio-transfer-2')).toBeVisible();
    await page.getByTestId('fresh-transfer-g6-ratio-transfer-2').click();
    await expect(page.getByTestId('attempt-status-pill')).toHaveCount(0);

    await page.getByRole('slider', { name: /Lime Juice \(oz\)/i }).fill('9');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();
    await expect(page.getByTestId('transfer-outcome-tag')).toContainText(
      'Independent Evidence Verified (+60 XP bonus)'
    );
    await expect(page.locator('header')).toContainText('200 XP');

    // C. Reading regular ratio question without revealing hint preserves Independent Mastery eligibility
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await openRatiosTrial(page);
    await page.getByRole('tab', { name: /Stories & Approaches/i }).click();
    await page.getByRole('tab', { name: /Trial Arena/i }).click();
    await expect(page.getByTestId('attempt-status-pill')).toHaveCount(0);
    await page.getByRole('button', { name: /Stand B \(\$3\.00/i }).click();
    await expect(page.getByTestId('question-outcome-tag')).toContainText('First-try unaided');
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    // Read Q2 without hint, switch tab, return -> still eligible
    await page.getByRole('tab', { name: /Stories & Approaches/i }).click();
    await page.getByRole('tab', { name: /Trial Arena/i }).click();
    await expect(page.getByTestId('attempt-status-pill')).toHaveCount(0);
    await page.getByLabel(/Numeric answer/i).fill('9');
    await expect(page.getByRole('button', { name: /Check Answer/i })).toBeEnabled();
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await expect(page.getByTestId('question-outcome-tag')).toContainText('First-try unaided');
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await page.getByRole('slider', { name: /Cyan Scoops/i }).fill('4');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();
    await expect(page.getByTestId('question-outcome-tag')).toContainText('First-try unaided');
    await page.getByRole('button', { name: /Finish Trial/i }).click();
    await expect(page.getByTestId('trial-summary-heading')).toContainText(
      'Independent Mastery Verified: Ratios & Unit Rates'
    );
    await expect(page.locator('header')).toContainText('230 XP');

    // D. Legacy v1 save with g6-ratios-rates preserves XP, stars, and Prior Practice label
    await page.evaluate(() => {
      localStorage.setItem(
        'axioma_save_v1',
        JSON.stringify({
          xp: 310,
          starsByConcept: { 'g6-ratios-rates': 2 },
          completedQuests: { 'g6-ratio-q1': true },
          explorerMode: false,
          muted: false,
          cognitiveDepth: 'visual',
        })
      );
    });
    await page.reload();
    await expect(page.locator('header')).toContainText('310 XP');
    await page.getByRole('button', { name: /Pattern Navigators/i }).click();
    await expect(page.getByTestId('evidence-badge').first()).toHaveAttribute(
      'data-status',
      'legacy_practice'
    );

    expect(pageErrors).toEqual([]);
  });

  test('Grade 6 Ratios at 390x844: finish fresh interactive ratio case with named controls and keyboard without overflow', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    await openRatiosTrial(page, true);

    const checkNoOverflow = async () => {
      const ok = await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1
      );
      expect(ok).toBe(true);
    };

    await checkNoOverflow();

    // Complete assisted trial so fresh transfer options appear
    await page.getByRole('button', { name: /Need a Hint/i }).click();
    await page.getByRole('button', { name: /Stand B \(\$3\.00/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await checkNoOverflow();
    await page.getByLabel(/Numeric answer/i).fill('9');
    await page.getByRole('button', { name: /Check Answer/i }).click();
    await page.getByRole('button', { name: /Next Challenge/i }).click();
    await checkNoOverflow();
    await page.getByRole('slider', { name: /Cyan Scoops/i }).fill('4');
    await page.getByRole('button', { name: /Lock In Setting/i }).click();
    await page.getByRole('button', { name: /Finish Trial/i }).click();
    await checkNoOverflow();

    // Use named controls + keyboard to open and complete Fresh Interactive: Match the 3:4 Citrus Punch
    const freshInteractiveBtn = page.getByRole('button', {
      name: /Fresh Interactive: Match the 3:4 Citrus Punch/i,
    });
    await freshInteractiveBtn.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { name: /Match the 3:4 Citrus Punch/i })).toBeVisible();
    await checkNoOverflow();

    // Focus named slider Lime Juice (oz) and adjust from initial 1 -> 9 via keyboard ArrowRight
    const limeSlider = page.getByRole('slider', { name: /Lime Juice \(oz\)/i });
    await limeSlider.focus();
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('ArrowRight');
    }
    await expect(page.getByTestId('ratio-mixer-readout')).toContainText('9 oz Lime : 12 oz Mango');

    // Tab from slider to Lock In Setting and press Enter
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('transfer-outcome-tag')).toContainText(
      'Independent Evidence Verified (+60 XP bonus)'
    );
    await expect(page.locator('header')).toContainText('200 XP');
    await checkNoOverflow();

    expect(pageErrors).toEqual([]);
  });
});
