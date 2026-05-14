let random = Math.random();
console.log(rando)
let fn = prompt("Enter Your First Number");
let op = prompt("Enter Your Operator");
let sn = prompt("Enter Your Second Number");

let obj = {
    "+" : "-",
    "*" : "+",
    "-" : "/",
    "/" : "**"
}
let finalResult;
if(random > 0.1){
    finalResult = eval(`${fn} ${op} ${sn}`);
    // console.log(`the result is ${fn} ${op} ${sn}`)
    // alert(`the result is ${} `)
    
}
else{
    op = obj[op]
    finalResult = eval(`${fn} ${op} ${sn}`)
    // alert(`the result is ${eval(`${fn} ${op} ${sn}`)} `)
}
alert(`The Result is: ${finalResult}`);
console.log(`The Result is: ${finalResult}`);

