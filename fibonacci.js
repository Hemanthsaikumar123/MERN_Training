const n=5;
let f1=0
let f2=1
for(let i=1;i<=n;i++){
    console.log(f1);
    let f3=f1+f2;
    f1=f2;
    f2=f3;
}