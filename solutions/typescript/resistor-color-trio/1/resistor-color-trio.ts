export function decodedResistorValue(colors: string[]) : string {
  //throw new Error('Remove this line and implement the function')
  
  let n0 = findIndex(colors[0] as Color);    
  let n1 = findIndex(colors[1] as Color);
  let n2 = findIndex(colors[2] as Color);
  
  let n = (10 * n0 + n1) * Math.pow(10, n2);
  
  if (n < 1000) {
    return n.toString().concat(' ohms');
  } else if (n < 1000000) {
    return (n / 1000).toString().concat(' kiloohms');
  } else if (n < 1000000000) {
    return (n / 1000000).toString().concat(' megaohms');
  } else {
    return (n / 1000000000).toString().concat(' gigaohms');
  }   

  //return n.toString().concat(' ohms');

}

export const validColors = [
      'black',
      'brown',
      'red',
      'orange',
      'yellow',
      'green',
      'blue',
      'violet',
      'grey',
      'white',
    ] as const;


// extract string literal Union type
export  type Color = typeof validColors[number];
    
export function isValidColor(color: string): color is Color {
    return validColors.includes(color as Color);
}

export function findIndex(color: Color): number {
    return validColors.indexOf(color);
}