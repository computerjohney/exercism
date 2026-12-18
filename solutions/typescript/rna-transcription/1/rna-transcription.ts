export function toRna(dna: string): string {
  //throw new Error('Remove this line and implement the function')

  let rna = '';

  // Define a Map where both keys and values are single-character strings
  const charMap = new Map<string, string>([ 
    ['G', 'C'],
    ['C', 'G'],
    ['T', 'A'],
    ['A', 'U']
  ]);

const regex = /[^GCTA]/; // Regular expression to match any character that is not G, C, T, or A

if (regex.test(dna)) {
  throw new Error('Invalid input DNA.');
}

for (const char of dna) {
  let rnaChar = charMap.get(char);
  if (rnaChar === undefined) {
    throw new Error('Invalid input DNA.');
  }
  rna = rna.concat(rnaChar);
}

return rna;

}
