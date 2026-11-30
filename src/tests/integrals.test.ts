import { describe, expect, it } from 'vitest';
import {
  INTEGRAL_BOUNDS,
  INTEGRAL_CURVES,
  computeRiemannSum,
  computeSweptVolume,
} from '../math/integrals';

function simpsonIntegrate(fn: (x: number) => number, a: number, b: number, steps = 1000): number {
  const h = (b - a) / steps;
  let sum = fn(a) + fn(b);
  for (let i = 1; i < steps; i++) {
    sum += fn(a + i * h) * (i % 2 === 0 ? 2 : 4);
  }
  return (sum * h) / 3;
}

describe('P1 Integrals & Solids of Revolution Math Engine', () => {
  it('matches exact 2D Riemann values on x^2 over [0, 2] with 8 rectangles', () => {
    const left = computeRiemannSum('quad', 8, 'left', INTEGRAL_BOUNDS);
    const mid = computeRiemannSum('quad', 8, 'mid', INTEGRAL_BOUNDS);
    const right = computeRiemannSum('quad', 8, 'right', INTEGRAL_BOUNDS);

    expect(left.toFixed(3)).toBe('2.188');
    expect(mid.toFixed(3)).toBe('2.656');
    expect(right.toFixed(3)).toBe('3.188');
    expect(INTEGRAL_CURVES.quad.exactSignedArea.toFixed(3)).toBe('2.667');
  });

  it('preserves exact signed integral -2 on x^3 - 3x over [0, 2]', () => {
    expect(INTEGRAL_CURVES.cubic.exactSignedArea).toBe(-2);
    expect(INTEGRAL_CURVES.cubic.exactSignedAreaText).toBe('-2');
    const numeric = simpsonIntegrate(INTEGRAL_CURVES.cubic.f, 0, 2);
    expect(numeric).toBeCloseTo(-2, 6);
  });

  it('computes exact swept revolution volumes about x-axis for x^2 over [0, 2]', () => {
    const full = computeSweptVolume('quad', 360);
    expect(full.symbolicText).toBe('32π/5');
    expect(full.exactVolume).toBeCloseTo((32 * Math.PI) / 5, 10);

    const half = computeSweptVolume('quad', 180);
    expect(half.symbolicText).toBe('16π/5');
    expect(half.exactVolume).toBeCloseTo((16 * Math.PI) / 5, 10);

    const zero = computeSweptVolume('quad', 0);
    expect(zero.symbolicText).toBe('0');
    expect(zero.exactVolume).toBe(0);
  });

  it('computes nonnegative swept volume for all curves matching numerical Simpson integral of pi * f(x)^2', () => {
    for (const id of ['quad', 'cubic', 'sine'] as const) {
      const spec = INTEGRAL_CURVES[id];
      const expectedFull =
        Math.PI * simpsonIntegrate((x) => spec.f(x) * spec.f(x), 0, 2, 1200);
      const full = computeSweptVolume(id, 360);
      expect(full.exactVolume).toBeGreaterThan(0);
      expect(full.exactVolume).toBeCloseTo(expectedFull, 5);
    }
  });
});
