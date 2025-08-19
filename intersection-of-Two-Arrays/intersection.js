const array = []
const array1 = []

function two(){
    let n1 = document.getElementById("v1").value
    array.push(n1)
    let n2 = document.getElementById("v2").value
    array1.push(n2)
 const intersection = array.filter(item => array1.includes(item));
  document.getElementById("a").innerHTML ="First Array :- " + array
   document.getElementById("b").innerHTML ="Second Array :- " + array1

 document.getElementById("a1").innerHTML ="this is intersection of two array :- " + intersection 

 
}
