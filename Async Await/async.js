// async function getData() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(404)
//         }, 3000);
//     })
// }
// async function main(){
//     console.log("Hello Wolrd...");
//     console.log("Hello Wolrd 2");
//     console.log("Hello Wolrd 3");
//     let data = await getData()
//     console.log("New World...");
//     console.log("New World 2...");
// }
// main()

async function getData() {
    let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
        let data = await x.json
        return data 
        // console.log(data)
    //   .then(response => response.json())
    //   .then(json => console.log(json))
}
async function main(){
    console.log("Hello Wolrd...");
    console.log("Hello Wolrd 2");
    console.log("Hello Wolrd 3");
    let data = await getData()
    console.log("New World...");
    console.log("New World 2...");
}
main()