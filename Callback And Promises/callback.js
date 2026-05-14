console.log("Hey There was a small problem");
console.log("Hey There was a big problem");

setTimeout(() => {
    console.log("time interval hun ...")
}, 2000);

setTimeout(() => {
    console.log("time interval hun 2...")
}, 3000);


console.log("Me time interval k bad aya hun")
const callback = (arg)=>{
    console.log(arg)
}
const loadscript =(src, callback)=>{
   let sc = document.createElement("script")
   sc.src = src;
   sc.onload = callback("Rahul")
   document.head.append(sc)
}
loadscript("Google.com", callback )

