function download(url,cb){
    let profileimg=url.split('/').pop();
    setTimeout(()=>{
         console.log(profileimg);
         console.log("image download hogyi")
         cb(profileimg,upload);

    },2000)
    



}

function compress(profileimg,cb){
    //jpg se webp
    let comp=profileimg.split('.')[0]+'.webp'
    setTimeout(()=>{
          console.log(comp)
           console.log("image compress hogyi")
         cb(comp);

    },2000)
   

}

function upload(comp){
    let uploadnew= "mera newweb"+comp;
    setTimeout(()=>{
         console.log(uploadnew)
           console.log("image upload hogyi")
        

    },2000)
    

}

download("https://shobhit.up/image/profile.img",compress)
// compress('profile.img')
// upload("shobhit.webp")

//download---compress--uplaod