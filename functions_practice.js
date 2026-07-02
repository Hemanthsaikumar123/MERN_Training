//Addition

function add(a,b){
    return a+b;
}

const sum=add(10,20);
console.log(`Sum of two numbers is: ${sum}`);

//calculator

function cal(a,b,op){
    if(op=='+'){
        return a+b;
    }else if(op=='-'){
        return a-b;
    }
    else if(op=='*'){
        return a*b;
    }
    else if(op=='/'){
        return a/b;
    }
    else{
        return "Invalid operator";
    }
}

cal(10,20,'+');

//Factorial

function factorial(n){
    if(n==0 || n==1){
        return 1;
    }
    return n*factorial(n-1);
}

const ans=factorial(5);
console.log(`Factorial of 5 is: ${ans}`);


//prime check

function isPrime(n){
    if(n<=1){
        return false;
    }
    for(let i=2;i<=Math.sqrt(n);i++){
        if(n%i==0){
            return false;
        }
    }
    return true;
}

if(isPrime(7)){
    console.log(`7 is a prime number`);
}
else{
    console.log(`7 is not a prime number`);
}

//Greet

function greet(name){
    return `Hello ${name}`;
}

console.log(greet("Hemanth"));

//Arrow function example

const hello=(name)=>{
    return `Hello ${name}`;
}

console.log(hello("Hemanth"));