function display(val){
 document.getElementById("v1").value += val;
}

function CleareScreen(){
     document.getElementById("v1").value = "";
}

function solve(){
    let x = document.getElementById("v1").value ;
    let y = eval(x)
    document.getElementById("v1").value = y ;

}