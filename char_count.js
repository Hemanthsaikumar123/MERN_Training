//character count
const s3="Hello";
let charCount={};
for(let i=0;i<s3.length;i++){
    let char=s3[i];
    if(charCount[char]){
        charCount[char]++;
    }
    else{
        charCount[char]=1;
    }
}
console.log(charCount);
// console.log(`Character count in string is: ${JSON.stringify(charCount)}`);

//word count
const s4="Hello World Hello";
let wordCount={};
let words=s4.split(" ");
for(let i=0;i<words.length;i++){
    let word=words[i];
    if(wordCount[word]){
        wordCount[word]++;
    }
    else{
        wordCount[word]=1;
    }
}
console.log(wordCount);
