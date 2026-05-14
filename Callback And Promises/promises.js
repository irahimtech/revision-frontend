console.log('Hello Promises');
let prom1 = new Promise((resolve, reject)=>{
    setTimeout(() => {
        console.log("Hello I am Prom 1")
        resolve("Rahul")
    }, 3000);
})
// prom1.then((a)=>{
//     console.log(a)
// })


let prom2 = new Promise((resolve, reject)=>{
    setTimeout(() => {
       console.log('Hello I am Prom 2');
       resolve("rahul 2") 
    }, 3000);
})
// prom2.then((b)=>{
//     console.log(b)
// })



let prom3 = new Promise((resolve, reject)=>{
    setTimeout(() => {
        console.log('Hello i am prom 3');
        resolve("Rahul 3")
    }, 3000);
})
// prom3.then((c)=>{
//     console.log(c);
    
// })


let prom4 = new Promise((resolve, reject)=>{
    let e = Math.random(); 
    console.log(e);
    
    if(e < 0.5 ){
        reject("Your Request is rejected...")
    }
    else{

        setTimeout(() => {
            console.log('Hello This is promise 4');
            resolve("rahul 4")
        }, 4000);
    }
})
// prom4.then((d)=>{
//     console.log(d);
    
// }).catch((err)=>{
//     console.log(err);
    
// })
let p = Promise.allSettled([prom1, prom2, prom3, prom4])
p.then((a)=>{
    console.log(a);
}).catch((err)=>{
    console.log(err);
    
})













