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

const output = newPrice(1009, 7);
console.log(output);