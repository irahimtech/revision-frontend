console.log("script.js initializing")
let boxes = document.querySelector(".container").children

function getRandomColor(){
    let val1 = Math.ceil(0 + Math.random()* 255);
    let val2 = Math.ceil(0 + Math.random()* 255);
    let val3 = Math.ceil(0 + Math.random()* 255);
    return `rgb(${val1}, ${val2}, ${val3})`
}


setInterval(() =>{
    Array.from(boxes).forEach(e=>{
        e.style.backgroundColor = getRandomColor()
        e.style.color = getRandomColor()
        e.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)"
    
});
}, 2000);
// setInterval(() => {
//     Array.from(boxes).forEach(e => {
//         e.style.backgroundColor = getRandomColor()
//         e.style.color = getRandomColor()
        
//         // Smooth transition ke liye ye line add karein
//         e.style.transition = "all 0.5s ease-in-out" 
//     });
// }, 2000);