export type IntegralCurveId = 'quad' | 'cubic' | 'sine';
export type RiemannMethod = 'left' | 'mid' | 'right';

export const INTEGRAL_BOUNDS = {
  a: 0,
  b: 2,
} as const;

export interface IntegralCurveSpec {
  id: IntegralCurveId;
  label: string;
  tex: string;
  integrandExpr: string;
  f: (x: number) => number;
  df: (x: number) => number;
  exactSignedArea: number;
  exactSignedAreaTex: string;
  exactSignedAreaText: string;
  /** Exact coefficient C such that full 360° volume about x-axis is C * pi */
  exactVolumePiCoeff: number;
  /** Rational fraction (p / q) for rational C, null if transcendental */
  rationalVolumeCoeff: { p: number; q: number } | null;
}

export const INTEGRAL_CURVES: Record<IntegralCurveId, IntegralCurveSpec> = {
  quad: {
    id: 'quad',
    label: 'x²',
    tex: 'f(x)=x^2',
    integrandExpr: 'x^2',
    f: (x) => x * x,
    df: (x) => 2 * x,
    exactSignedArea: 8 / 3,
    exactSignedAreaTex: '\\frac{8}{3}',
    exactSignedAreaText: '2.667',
    exactVolumePiCoeff: 32 / 5,
    rationalVolumeCoeff: { p: 32, q: 5 },
  },
  cubic: {
    id: 'cubic',
    label: 'x³ - 3x',
    tex: 'f(x)=x^3-3x',
    integrandExpr: 'x^3-3x',
    f: (x) => x * x * x - 3 * x,
    df: (x) => 3 * x * x - 3,
    exactSignedArea: -2,
    exactSignedAreaTex: '-2',
    exactSignedAreaText: '-2',
    exactVolumePiCoeff: 136 / 35,
    rationalVolumeCoeff: { p: 136, q: 35 },
  },
  sine: {
    id: 'sine',
    label: '2 + sin(x)',
    tex: 'f(x)=2+\\sin(x)',
    integrandExpr: '2+\\sin(x)',
    f: (x) => 2 + Math.sin(x),
    df: (x) => Math.cos(x),
    exactSignedArea: 5 - Math.cos(2),
    exactSignedAreaTex: '5 - \\cos(2)',
    exactSignedAreaText: (5 - Math.cos(2)).toFixed(3),
    exactVolumePiCoeff: 13 - 4 * Math.cos(2) - 0.25 * Math.sin(4),
    rationalVolumeCoeff: null,
  },
};

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function computeRiemannSum(
  curveId: IntegralCurveId,
  n: number,
  method: RiemannMethod,
  bounds: { a: number; b: number } = INTEGRAL_BOUNDS
): number {
  const curve = INTEGRAL_CURVES[curveId];
  const w = (bounds.b - bounds.a) / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const sampleX =
      method === 'left'
        ? bounds.a + i * w
        : method === 'right'
          ? bounds.a + (i + 1) * w
          : bounds.a + (i + 0.5) * w;
    sum += curve.f(sampleX) * w;
  }
  return sum;
}

export function computeDiskRiemannVolume(
  curveId: IntegralCurveId,
  n: number,
  method: RiemannMethod,
  sweepDeg: number,
  bounds: { a: number; b: number } = INTEGRAL_BOUNDS
): number {
  const clampedDeg = Math.max(0, Math.min(360, sweepDeg));
  if (clampedDeg === 0) return 0;
  const curve = INTEGRAL_CURVES[curveId];
  const w = (bounds.b - bounds.a) / n;
  const fraction = clampedDeg / 360;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const sampleX =
      method === 'left'
        ? bounds.a + i * w
        : method === 'right'
          ? bounds.a + (i + 1) * w
          : bounds.a + (i + 0.5) * w;
    const r = curve.f(sampleX);
    sum += r * r * w;
  }
  return fraction * Math.PI * sum;
}

export interface SweptVolumeResult {
  curveId: IntegralCurveId;
  sweepDeg: number;
  fraction: number;
  exactVolume: number;
  decimalText: string;
  symbolicText: string;
  symbolicTex: string;
  exactSignedArea: number;
  exactSignedAreaText: string;
}

export function computeSweptVolume(
  curveId: IntegralCurveId,
  sweepDeg: number
): SweptVolumeResult {
  const clampedDeg = Math.max(0, Math.min(360, sweepDeg));
  const curve = INTEGRAL_CURVES[curveId];
  const fraction = clampedDeg / 360;
  const exactVolume = fraction * Math.PI * curve.exactVolumePiCoeff;

  if (clampedDeg === 0) {
    return {
      curveId,
      sweepDeg: 0,
      fraction: 0,
      exactVolume: 0,
      decimalText: '0.000',
      symbolicText: '0',
      symbolicTex: '0',
      exactSignedArea: curve.exactSignedArea,
      exactSignedAreaText: curve.exactSignedAreaText,
    };
  }

  let symbolicText: string;
  let symbolicTex: string;

  if (curve.rationalVolumeCoeff && Number.isInteger(clampedDeg)) {
    const num = curve.rationalVolumeCoeff.p * clampedDeg;
    const den = curve.rationalVolumeCoeff.q * 360;
    const g = gcd(num, den);
    const p = num / g;
    const q = den / g;
    if (q === 1) {
      symbolicText = p === 1 ? 'π' : `${p}π`;
      symbolicTex = p === 1 ? '\\pi' : `${p}\\pi`;
    } else {
      symbolicText = `${p}π/${q}`;
      symbolicTex = `\\frac{${p}\\pi}{${q}}`;
    }
  } else {
    const coeff = fraction * curve.exactVolumePiCoeff;
    symbolicText = `${coeff.toFixed(3)}π`;
    symbolicTex = `${coeff.toFixed(3)}\\pi`;
  }

  return {
    curveId,
    sweepDeg: clampedDeg,
    fraction,
    exactVolume,
    decimalText: exactVolume.toFixed(3),
    symbolicText,
    symbolicTex,
    exactSignedArea: curve.exactSignedArea,
    exactSignedAreaText: curve.exactSignedAreaText,
  };
}
