function convert(){
    const value =parseFloat(document.getElementById("inputValue").value);
    const unitFrom = document.getElementById("unitFrom").value;
    const unitTo= document.getElementById("unitTo").value;
    const result = document.querySelector(".result");

    

    // if(isNaN(value)){
    //     result.innerHTML ="Please enter a valid number"
    // }
    let valueInMeter;
    if(unitFrom === "m"){
    valueInMeter = value;
    }
    else if(unitFrom ==="km"){
        valueInMeter = value* 1000;
    }
    else if(unitFrom === "cm"){
        valueInMeter = value/100;
    }

    let convertedValue;
    if(unitTo==="m"){
        convertedValue = valueInMeter
    }
    else if(unitTo === "km"){
        convertedValue = valueInMeter/1000;
    }
    else if(unitTo === "cm"){
        convertedValue = valueInMeter * 100;
    }

   if(isNaN(convertedValue)){
    result.textContent = "Invalid"
   }
   else{
    result.textContent =`${convertedValue} ${unitTo}`
   }
}    

