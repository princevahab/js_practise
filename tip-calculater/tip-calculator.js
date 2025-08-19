 function calculator(){
   let amount = parseInt(document.getElementById("v1").value);
   let tip = parseInt(document.getElementById("v2").value);

 
 let a = amount * tip /100
 let gst = amount * 18/100

 

 document.getElementById("a1").innerHTML = "Amount :-" + amount;
 document.getElementById("a2").innerHTML = "tip :-" + a ;
 document.getElementById("a3").innerHTML = "gst :-" + gst;

 let total = amount + gst + a;

 document.getElementById("a4").innerHTML = "total :-" + total ;

}


