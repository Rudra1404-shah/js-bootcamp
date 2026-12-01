let teaFlavours = ["green tea" , 
    "black tea" , "oolong tea"
]

firstTea  = teaFlavours[0]
console.log(firstTea);


// 2 Challange

cities = ["London" , "Tokyo" ,"Paris" , "NewYork"] 

favouriteCity = cities[3]

console.log(favouriteCity);
  

teaTypes = ["herbal tea" , "white tea" , "masala Chai"]

teaTypes[1] = "jasmine chai" 

console.log(teaTypes);


teaOrders = ["chai" , "iced tea" , "matcha" , "earl grey"]

lastOrder = teaOrders.pop()

console.log(lastOrder);

console.log(teaOrders);


teaOrders.push("Americano")

console.log(teaOrders);


coffeeOrder = [...teaOrders]
teaOrders.pop()
console.log(teaOrders,coffeeOrder);



europeanCities = ["Paris" , "Rome"]
asianCities = ["Tokyo" , "Bangkok"]

worldCities = europeanCities.concat(asianCities)

// worldCities = 
console.log(worldCities);

let contains = worldCities.includes("okyo")

console.log(contains);
