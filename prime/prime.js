function prime(){
    let a = document.getElementById("pri").value;
    let flag = false;
    for(let i = 2; i < a ; i++ ){
   if(a % i == 0){
    flag = true
   }
    }
    if(flag == true){
        document.getElementById("result").innerHTML = "this is prime number"
    }else{
         document.getElementById("result").innerHTML = "this is not prime number"
    }


}