teaOrders = ["iced tea" , "matcha", "chai" , "earl grey","oolong tea"]
selectedTeas = []
for (let i = 0 ; i < teaOrders.length ; i++){
    if (teaOrders[i] === 'chai'){
        break;
    }
    selectedTeas.push(teaOrders[i])
}
console.log(selectedTeas)


worldCities = ['London','New York','Paris','Berlin']
visitedCities = []

for (let i = 0 ; i < worldCities.length ; i++){
    if (worldCities[i] === 'Paris'){
        continue
    }
    visitedCities.push(worldCities[i])
}

console.log(visitedCities);


nums = [1,2,3,4,5]
smallNumber = []
for (const num of nums){
    if (num === 4){
        break;
    }
smallNumber.push(num)
}

console.log(smallNumber);



teaOrders = ["iced tea" , "matcha", "chai" , "earl grey","oolong tea"]

preferredTeas = []

for (const order of teaOrders){
if (order === "matcha"){
    continue
}
preferredTeas.push(order)
}

console.log(preferredTeas)