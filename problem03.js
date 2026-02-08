
/*function signature/sample */
function finalScore (omr) {
if(typeof omr !== "object" || omr === "null" || Array.isArray(omr)){
    return "Invalid"
}
let right = omr.right;
let wrong = omr.wrong;
let skip = omr.skip;
if(typeof right !== "number" || typeof wrong !== "number" || typeof skip !== "number"){
    return "Invalid";
}

if(right + wrong + skip !== 100){
    return "Invalid";
}

// calculate got the number
let number = (right * 1) -( wrong * 0.5) + (skip * 0);
let totalNumber = Math.round(number);
return totalNumber;       
}






const output =finalScore({right: 55, wrong: 15, skip: 30});
console.log(output);


