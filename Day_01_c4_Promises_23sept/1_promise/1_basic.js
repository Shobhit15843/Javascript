
function fulfillhandler(){
    console.log("promise poora hua")
}

function rejecthandler(){
    console.log("promise poora nhi hua")
}


let p =new Promise((resolve,reject)=>{
    let flag =true;
    if(flag) resolve();
    else reject();

})

p 
  .then(fulfillhandler)
  .catch(rejecthandler)