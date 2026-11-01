

for(let i =1; i<=100;i++){
    let str="";
    if(i%3==0) {
           str="fizz";
           
    }
    if(i%5==0){
        str+="buzz";
        
    }
    
    let x = ((str=="") ? i : str);
     let numberlist = document.querySelector(".numberlist")
     
     let li =document.createElement("li")
     li.innerText+=`${x}`;
     numberlist.appendChild(li);

    


}


// i%3==0 print "fizz"
// i%5==0 print "buzz"
// i%15==0 print "fizzbuzz"
// else print number