//cant reassigned
//cant redeclare

const x = 18;
function test() {
    const x = 10;
    // const x = 20; //GIVES error because we are trying to redeclare the variable in the same scope
    console.log(x);
}


function test1() {
    console.log(x); 
}

test();
test1();






