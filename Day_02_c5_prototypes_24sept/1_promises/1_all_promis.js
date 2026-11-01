function sortarray1(a){
    return new Promise((res,rej)=>{
        a.sort((a,b)=>a-b);
        res(a);


    })

}


function sortarray2(a){
    return new Promise((res,rej)=>{
         a.sort((a,b)=>a-b);
         res(a)
        
    })

}


let arr1=[26,3,7,1];
let arr2=[5,1,3,7,8];

//in this pass array of promises
Promise.all([sortarray1(arr1),sortarray2(arr2)]).then(data=>{
    //console.log(data);
    let x = [...data[0],...data[1]]
    console.log(x)
})

