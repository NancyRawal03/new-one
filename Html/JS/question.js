let n=10;
let sum=0;
for(i=1;i<=n;i++){
    sum=sum+i;
}
console.log("sum of numbers from 1 to"+n+" is:"+sum);


let t=10;
let fact=1;
for(let i=1;i<=t;i++){
fact *=i;
}
console.log("factorial of "+t+"is:"+fact);

let s=10;
let count=0;
for(let i=1; i<=s; i++){
    if(i%2==0){
        count++;
    }
}
console.log("no. of even no.from 1 to" +s+" is:" +count);


let p=10;
let add=0;
for(let i=1;i<=p; i++){
    if(i%2!==0){
        add+=i;
    }
}
console.log("sum of odd no. from 1 to" +p+ " is:" +add);

