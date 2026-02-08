// problem: 01 .........
function newPrice(currentPrice , discount ) {
      
    if(typeof currentPrice === 'number' && typeof discount === 'number' && discount >= 0 && discount <= 100 ){

      const discountPrice = (currentPrice * discount) / 100;
      const lastPrice = (currentPrice - discountPrice).toFixed(3);

      return lastPrice;

    }
    else{
        return "Invalid";
    }
}

//Problem: 02..........

function validOtp(otp) {
    if(typeof otp !== "string"){
        return "Invalid";
    }
    if(otp.length === 8 && otp.startsWith("ph-")){
        return true;
    }
    else{
        return false;
    }
}


//Problem: 03..........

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



//Problem: 04..........

function gonoVote(array){
 if(Array.isArray(array)!==true){
    return "Invalid";
 }
 let haVotes = 0;
 let naVotes = 0;

 for(const vote of array){
    if(vote === "ha"){
        haVotes += 1;
    }
    else if(vote === "na"){
        naVotes += 1;
    }
 }

 //compare....................................
 if(haVotes > naVotes){
    return true;
 }
 else if(naVotes === haVotes){
    return "equal";
 }
 else if(naVotes > haVotes){
    return false;
 }

}

//Problem: 05..........

function  analyzeText(str) {
    if(typeof str !== "string" || str.trim() === ""){
        return "Invalid";
    }
    const words = str.trim().split(/\s+/);
    let longwords = "";
    
    for(let word of words){
        if(word.length > longwords.length){
            longwords = word;
        }
    }

    // token count 
     const totalLetter= str.split(" ").join('').length;
    return {
        longwords: longwords,
        token : totalLetter
    };
    
}
