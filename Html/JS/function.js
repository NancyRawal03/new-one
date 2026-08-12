/*function giveFinalPrice(price,discount){
    let discountedPrice = price * discount /100;
    let finalPrice = price - discountedPrice;
    console.log(finalPrice)
}

giveFinalPrice(5000,10)
giveFinalPrice(1200,8)

function giveTable(n){
    for(let i =1;i<=10;i++){
        console.log(i*n)
    }
}
                        
giveTable(109)*/


function add(a,b){
    return a+b;

}

let val=add(10 ,20)
console.log(val)
console.log(add(9,10))

/*const greet=(name) =>{
     console.log(hello);
}

greet();*/

function celsiusToFahrenheit(celsius){
    let Fahrenheit = (celsius * 9 / 5) + 32;
    return Fahrenheit;
}

let celsius = 25;
let result =
celsiusToFahrenheit(celsius);

console.log("Temperature in Fahrenheit = " + result);

function getgrades(percentage){
    if(percentage>=90){
        return "A grade";
    }
    else if(percentage >= 80) {
        return"B grade";
    }
    else if(percentage >=70 ) {
        return"C grade";
    }
    else if(percentage >= 60) {
        return"D grade";
    }
    else {
        return"fail";
    }

}

let percentage = 92;
let grade = getgrades(percentage);

console.log( "percentage"+ percentage);
console.log( "grade"+ grade);

