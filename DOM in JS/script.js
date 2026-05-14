let boxes = document.getElementsByClassName("box")
console.log(boxes)

boxes[2].style.backgroundColor = "red "

document.getElementById("redo").style.backgroundColor = "Green";

// document.getElementById("redo").style.cssText =
//  "background-color: green; color: white; border: 2px solid black; padding: 10px;";


document.getElementById("bedo").style.cssText =
    //  document.getElementById("redo").style.cssText =

    "background-color: green; color: white; border: 2px solid black; padding: 10px;";
//  "background-color: green; color: white; border: 2px solid black; padding: 10px;";
document.querySelector(".box").style.backgroundColor = "Yellow";


document.querySelectorAll(".box").forEach(e => {
    e.style.cssText = "background-color: pink; color: purple; border: 5px solid yellow; border-radius: 15px; padding: 15px; margin: 10px; font-size: 1.3rem; "
})