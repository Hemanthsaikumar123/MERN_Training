//ressign
//redeclare - but not in same scope

function test() {
    let x = 10;
    let X = 20;  //GIVES error 
}

function test1() {
    let x = 10;
    {
        let x = 20; //this is allowed because it is in different scope
        console.log(x);
    }
    console.log(x);
}

let name = "Hemanth";
let age = 21;
age = 22; //this is allowed because age is declared with let and we are reassigning it
console.log(`My name is ${name} and I am ${age} years old.`);

