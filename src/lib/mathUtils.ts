export function numberToWords(n: number): string {
  if (n === 0) return 'zero';

  const units = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const scales = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion'];

  function convertChunk(num: number): string {
    let chunkWords = '';

    if (num >= 100) {
      chunkWords += units[Math.floor(num / 100)] + ' hundred ';
      num %= 100;
    }

    if (num >= 20) {
      chunkWords += tens[Math.floor(num / 10)] + (num % 10 !== 0 ? '-' + units[num % 10] : '');
    } else if (num > 0) {
      chunkWords += units[num];
    }

    return chunkWords.trim();
  }

  let words = '';
  let scaleIndex = 0;
  let absN = Math.abs(n);

  while (absN > 0) {
    const chunk = absN % 1000;
    if (chunk > 0) {
      const chunkWords = convertChunk(chunk);
      words = chunkWords + (scales[scaleIndex] ? ' ' + scales[scaleIndex] : '') + (words ? ' ' + words : '');
    }
    absN = Math.floor(absN / 1000);
    scaleIndex++;
  }

  return (n < 0 ? 'negative ' : '') + words.trim();
}

export function countSignificantFigures(numStr: string): number {
  let s = numStr.trim().replace('-', '');
  if (s === '') return 0;
  
  // Remove decimal point for counting if present
  let hasDecimal = s.includes('.');
  let cleaned = s.replace('.', '');
  
  // Rule 1: All non-zero digits are significant
  // Rule 2: Zeros between non-zero digits are significant
  // Rule 3: Leading zeros are never significant
  // Rule 4: Trailing zeros in a number with a decimal point are significant
  // Rule 5: Trailing zeros in a number without a decimal point are NOT significant (usually)
  
  // Remove leading zeros
  cleaned = cleaned.replace(/^0+/, '');
  if (cleaned === '') return hasDecimal ? 1 : 0; // "0.0" has 1 sig fig (the 0 after decimal) or "0" has 0?
  
  if (!hasDecimal) {
    // Remove trailing zeros
    cleaned = cleaned.replace(/0+$/, '');
  }
  
  return cleaned.length;
}

export function roundToSigFigs(n: number, sigFigs: number): string {
  if (n === 0) return '0';
  const multiplier = Math.pow(10, sigFigs - Math.floor(Math.log10(Math.abs(n))) - 1);
  return (Math.round(n * multiplier) / multiplier).toString();
}

export function toScientific(n: number): string {
  if (n === 0) return '0';
  const exponent = Math.floor(Math.log10(Math.abs(n)));
  const mantissa = n / Math.pow(10, exponent);
  return `${mantissa.toFixed(4).replace(/\.?0+$/, '')} × 10^${exponent}`;
}

export function parseWordToNumber(input: string): number | null {
  const multipliers: Record<string, number> = {
    'thousand': 1000,
    'million': 1000000,
    'billion': 1000000000,
    'trillion': 1000000000000
  };
  
  const parts = input.toLowerCase().split(/\s+/);
  if (parts.length === 2) {
    const value = parseFloat(parts[0]);
    const multiplier = multipliers[parts[1].replace(/s$/, '')];
    if (!isNaN(value) && multiplier) {
      return value * multiplier;
    }
  }
  return null;
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    a %= b;
    [a, b] = [b, a];
  }
  return a;
}

export function simplifyFraction(num: number, den: number): [number, number] {
  const common = gcd(num, den);
  return [num / common, den / common];
}

export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}
