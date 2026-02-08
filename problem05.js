/*function signature/sample */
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

 

const output = analyzeText('I am a little honest person');
console.log(output);