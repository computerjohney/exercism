// Package weather provides a current weather forecast for cities in Goblinocus
// based on their location, CurrentLocation
// and their current weather condition, CurrentCondition.
package weather

var (
	// CurrentCondition is a package variable string, the city's current weather condition.
	CurrentCondition string
	// CurrentLocation is a package variable string, the city's location.
	CurrentLocation  string
)

// Forecast returns a string with the location and the current weather condition
// based on the city and condition arguments passed to it.
func Forecast(city, condition string) string {
	CurrentLocation, CurrentCondition = city, condition
	return CurrentLocation + " - current weather condition: " + CurrentCondition
}
