function downloadmovie(url){
    return new Promise((res,rej)=>{
        if(!url) rej('url not provided');
        else{
            console.log("downlaod staretd")
            setTimeout(()=>{
                let moviename=url.split('/').pop();
                res(moviename);


            },2000)
        }
        

    })

}

function compress(moviename){
    return new Promise((res,rej)=>{
        if(!moviename) rej('movie not provided');
        else{
            console.log("compression staretd")
            setTimeout(()=>{
                let compressedname=moviename.split('.')[0]+".zip ";
                res(compressedname);


            },2000)
        }
        

    })

}

function upload(compressedname){
    return new Promise((res,rej)=>{
        if(!compressedname) rej('compressed movie not provided');
        else{
            console.log("upload staretd")
            setTimeout(()=>{
                let newurl="https://goon.com//"+compressedname;
                res(newurl);


            },2000)
        }
        

    })

}


// let p = downloadmovie("https://fakeurl/krrish.mp4");
// p.then((moviename)=>{
//     console.log("download completed" ,moviename)
//     compress(moviename)
//        .then((compressedname)=>{
//         console.log("compression ended" ,compressedname)
//     upload(compressedname)
//         .then((newurl)=>{
//             console.log("upload ended" ,newurl)
//         })
//        })
       

// })
// .catch((msg)=>{
//     console.log(msg)


// })


downloadmovie("https://fakeurl/krrish.mp4")
.then(compress)
.then(upload)
.then(newurl=>{
    console.log("upload complete" , newurl)
})