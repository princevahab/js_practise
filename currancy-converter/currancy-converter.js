function INRtoUSD(){
 let INR = document.getElementById("v1").value;
 let USD = INR * 85
 document.getElementById("v2").value = USD
}

function USDtoINR(){
    let USD = document.getElementById("v2").value;
    let INR = USD * 85
    document.getElementById("v1").value = INR 
}

