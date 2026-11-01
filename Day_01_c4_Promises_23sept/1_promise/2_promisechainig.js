let p =new Promise((res,rej)=>{
    res();
})

p .then(()=>{
    console.log("promise poora hua ")
    return 2;
})

.then((data)=>{
    console.log("first promise returned value", data)
    return data*2;
})
.then((data)=>{
    console.log("second promise returned value", data)
     return data*2;
})
.then((data)=>{
    console.log("third promise returned value", data)
    
})


.catch(()=>{
    console.log("promise tut gya")
    
})