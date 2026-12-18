export function age(planet: string, seconds: number): number {
  //throw new Error('Remove this line and implement the function')
  // Define an array of interface objects
  interface Planet {
    [key: string]: number;
  }
  
  const planetArray: Planet[] = [
    { "Mercury": 0.2408467 },
    { "Venus": 0.61519726 },
    { "Earth": 1.0 },
    { "Mars": 1.8808158 },
    { "Jupiter": 11.862615 },
    { "Saturn": 29.447498 },
    { "Uranus": 84.016846 },
    { "Neptune": 164.79132 }
  ];

  
  const planetMap = new Map<string, number>(
    planetArray.map((planetObj) => {
      const planetName = Object.keys(planetObj)[0];
      const planetOrbit = planetObj[planetName];
      return [planetName.toLowerCase(), planetOrbit];
    })
  );
  
  const planetOrbit = planetMap.get(planet);
  if (planetOrbit === undefined) {
    throw new Error('Invalid input planet.');
  }
  //console.log(`Planet: ${planet}, Orbit: ${planetOrbit}`);
  return Math.round(seconds / (31557600 * planetOrbit) * 100) / 100;
}


