let x=-2;
if(x>=0){
    console.log("x is positive")
}
else {
console.log("x is negative")
}

let units=150;
let bill;
if(units<=100) {
    bill = units * 2;
}
else if(units>100) {
    bill = units * 5;
}
console.log("units consumed:" +units);
console.log("electricity bill:" +bill);
