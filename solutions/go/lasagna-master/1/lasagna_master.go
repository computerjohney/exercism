package lasagnamaster

//PreparationTime() takes layers as a slice and average prep time in minutes as an int
//returns estimate of total prep time in minutes as an int
func PreparationTime(layers []string, avg_prep_time int) int {
	if avg_prep_time == 0 {
		return len(layers)*2
	} else {
		return len(layers)*avg_prep_time
	}
}

//Quantities() function takes layers as a slice and returns grams of noodles and liters of sauce
func Quantities(layers []string) (noodles int, sauce float64){
	for _,layer := range layers {
		if layer == "noodles" {
			noodles += 50
		} else {
			if layer == "sauce" {
				sauce += 0.2
			}
		}
	}
	return noodles, sauce
}

//AddSecretIngredient() function modifies myList by replacing last item with last from friendsList
func AddSecretIngredient(friendsList, myList []string) {

	// Ensure neither slice is empty before indexing to avoid a runtime panic
	if len(myList) > 0 && len(friendsList) > 0 {
		myList[len(myList)-1] = friendsList[len(friendsList)-1]
	}
}

//ScaleRecipe() function
func ScaleRecipe(quantities []float64, number int) []float64 {
	// new slice
	scaledQuantities := make([]float64, len(quantities))
	//copy(scaledQuantities, quantities)
	for i, q := range quantities{
		scaledQuantities[i] = q * float64(number)/2

	}
	return scaledQuantities
}
