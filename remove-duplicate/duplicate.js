const array = []

function duplicate(){
    let name = document.getElementById("v1").value;
    array.push(name)
    let a = [...new Set(array)];
    document.getElementById("a1").innerHTML = "this is array:- " + JSON.stringify(a)
}