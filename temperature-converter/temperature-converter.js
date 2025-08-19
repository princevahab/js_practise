function celsius(){
 let a = document.getElementById("v1").value;
 let b = (a * 9/5) + 32
 document.getElementById("v2").value = b 
}
function fahrenheit(){
    let b = document.getElementById("v2").value; 
    let a = (b - 32 ) * 5/9
    document.getElementById("v1").value = a

}