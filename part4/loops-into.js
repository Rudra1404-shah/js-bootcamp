let sum = 0 
let counter = 1 
while (counter < 6){
sum += counter
counter +=1
}
console.log(sum);


countdown = [] 
count = 5 

while (count > 0){
    countdown.push(count)
    count-=1

}

console.log(countdown);


do{

 user_input = prompt("Enter your preferred chai type (stop to terminate)")
 
if (user_input !== 'stop'){
    teaCollections.push(user_input)
}
}while(user_input !== 'stop');