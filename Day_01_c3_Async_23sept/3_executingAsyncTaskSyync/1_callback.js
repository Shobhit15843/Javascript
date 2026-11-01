function maggilana(cb){
    console.log("maggi le aye")
cb(khana);
}

function banana(cb){
    console.log("maggi bnali")
    cb();

}

function khana(){
    console.log("maggi khali")

}

maggilana(banana)