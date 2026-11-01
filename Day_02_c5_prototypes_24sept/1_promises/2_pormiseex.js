let p1 = new Promise((res,rej)=>{
    setTimeout(() => {
        res("hello")
        
    }, 4000);
})
let p2 = new Promise((res,rej)=>{
    setTimeout(() => {
        res("worls")
        
    }, 2000);
})
let p3 = new Promise((res,rej)=>{
    setTimeout(() => {
        let flag = false;
        if(!flag) rej("nhi hu abro");
        else res("ggood")
        
    }, 1000);
})

Promise.all([p1,p2,p3]).then((data)=>{
    console.log(data)
}).catch((msg)=>{
    console.log(msg)
})

//promise.race bhi hota jo pehle khtm hua vo ata h 