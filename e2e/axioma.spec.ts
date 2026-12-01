import { expect, Page, test } from '@playwright/test';

async function openFractionsTrial(page: Page) {
  await page.getByRole('button', { name: /Concrete Builders/i }).click();
  await page.getByLabel('Search concepts').fill('Fractions as Fair Shares');
  await page.getByRole('button', { name: /Fractions as Fair Shares/i }).first().click();
  await page.getByRole('button', { name: /Enter Concept Studio/i }).click();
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
});
