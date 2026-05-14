let button = document.getElementById("btn")
button.addEventListener("click", ()=>{
    document.querySelector(".box").innerHTML = "Wah Bhai Apne Click kia..."
    // alert("I was Clicked")
})
button.addEventListener("dblclick", ()=>{
    document.querySelector(".box").innerHTML = "Wah Bhai Apne double Click kia..."
    // alert("I was Clicked")
})

