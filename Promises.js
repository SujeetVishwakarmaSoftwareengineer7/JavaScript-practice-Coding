let promish = new Promise((resolve, reject) => {
    console.log("i ma a new promish")
    resolve("sucess")
})  

// CH
// changes  
function  getdata(dataid, getnextdata) {
    return new Promise((resolve, reject) => {
            setTimeout(() => {
             console.log("data", dataid);
            if(getnextdata) {
                getnextdata();
            }
         }, 2000);
    })
}