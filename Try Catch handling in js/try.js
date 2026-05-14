// let a = prompt("Enter Your First Number :")
// let b = prompt("Enter Your Second Number :")
// if(isNaN(a) || isNaN(b)){
//     throw SyntaxError("Sorry Not Allowed.")
// }
// let sum = a + b
// console.log("Your Sum is : ", sum)

// ISKI COMMENT ISLIYE KIA K ISMA ADDITION NAI HORAHA THA 


// let a = prompt("Enter Your First Number")
// let b = prompt("Enter Your Second Number")
// let sum = a+b
// console.log('Your Sum Is : ', sum);




let a = prompt("Enter Your First Numnber : ")
let b = prompt("Enter Your Second Numnber : ")
if(isNaN(a) || isNaN(b)){
    throw SyntaxError("Sorry This Is Not Akllowed...")
}

let sum = parseInt(a) + parseInt(b)
function main(){
    let x = 2;
    try{
        console.log('Your Sum Is : ', sum*x );
        return true
        
    }
    catch (error){
        console.log('Error Agya Bhai Jaan');
        return false
        
    }
    finally{
        console.log('Files Are Closed And DB Server Aslo Closed...');
        
    }
}
let c = main()