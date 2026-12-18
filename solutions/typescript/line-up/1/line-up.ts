export function format(name: string, number: number): string {
  //throw new Error('Remove this line and implement the function')
  
  const n = number.toString();
  let lastDigit: number = 0;
  let last2Digits = number % 100;
  if (last2Digits !== 11 && last2Digits !== 12 && last2Digits !== 13) {
    lastDigit = number % 10;
  }

  type Ordinal = 'st' | 'nd' | 'rd' | 'th';
    
  const ord = (() : Ordinal => {
    switch (lastDigit) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  })();  // IIFE gets the ordinal suffix based on the number
  
  return `${name}, you are the ${n}${ord} customer we serve today. Thank you!`;
}
