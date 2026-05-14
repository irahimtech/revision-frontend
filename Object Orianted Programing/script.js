// let obj = {
//     id: 101,
//     name: "Rahul",
//     Company: "Apple"
// }
// console.log(obj);

// let animal = {
//     eats: true
// };
// let rabbit = {
//     jumps: true
// };
// rabbit.__proto__ = animal;


class Animal{
    constructor(name){
        this.name = name
        console.log('Objec Is Created...');
    }
    eats(){
        console.log('Kha raha hun');
        
    }
    jumps(){
        console.log('Khod raha hun');
        
    }
}
class lion extends Animal{
    constructor(name){
       super(name)
        console.log('Lion is Coming Now...');
        
    }
    eats(){
        super.eats()
        console.log('kha raha hun.../');
        
    }
    roar(){
        console.log('Lion Also Raoring');
        
    }

}
    

let a = new Animal("bunny");
console.log(a);
let l = new lion("Shera")
console.log(l);
