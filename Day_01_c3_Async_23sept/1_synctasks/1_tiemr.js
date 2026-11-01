function waitAsec(){
    let t1=new Date().getTime();
    while(new Date().getTime()<t1+1000){

    }
}


function waitnsec(n){
    for(let i =0;i<n;i++){
        waitAsec();
    }
}
console.log("hello")
waitnsec(5);
console.log("shobhit")
