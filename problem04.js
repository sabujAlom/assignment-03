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





const output = gonoVote(['ha', 'na', 'na', 'na']);
console.log(output);