function palin(){
    let name = document.getElementById("palin").value;
    let reverse = name.split("").reverse().join("")
    if(name == reverse){
        document.getElementById("result").innerHTML="this is polindrom number"
    }else{
            document.getElementById("result").innerHTML="this is not polindrom"
        }
    
}