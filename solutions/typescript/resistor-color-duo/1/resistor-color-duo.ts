export function decodedValue(colors: string[]) :number {
    //throw new Error('Remove this line and implement the function')
    //return COLORS.indexOf(color);  
    
    let n0 = findIndex(colors[0] as Color);    
    let n1 = findIndex(colors[1] as Color);
    
    let n = 10 * n0 + n1;

    return n;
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