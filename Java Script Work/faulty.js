// let random = Math.random();
// let a = 10; // pehla number
// let b = 10;  // doosra number
// let operator = "+";

// if (random < 0.1) {
//     // Yahan ghalat operation likhein (Faulty)
//     if (operator == "+") console.log(a - b); 
//     else if (operator == "*") console.log(a + b);
//     // wagera...
// } 
// else {
//     // Yahan sahi operation likhein
//     if (operator == "+") console.log(a + b);
//     else if (operator == "*") console.log(a * b);
// }


let random = Math.random();
let a = 10; 
let b = 5;
let opr = "+";
if (random < 0.1){
    if (opr == "+") console.log(a - b);
    else if (opr == "*") console.log(a + b);
}
else{
    if(opr == "+") console.log(a + b);
    else if (opr == "*") console.log(a * b);
}
