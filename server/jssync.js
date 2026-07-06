function register (cb){
setTimeout(()=>{
     console.log("register here");
     cb();
},8000)
}
function sendEmail(cb)
{
   setTimeout(()=>{
     console.log("send email");
     cb();
},2000)
}
function login(cb)
{
  setTimeout(()=>{
     console.log("login here");
     cb();
},1500)
}
function getData(cb)
{
setTimeout(()=>{
     console.log("fatch data");
     cb();
},4000)
}
function displayData()
{
    setTimeout(()=>{
     console.log("display data");
     
},3000)
}
register(()=>{
    sendEmail(()=>{
        login(()=>{
            getData(()=>{
                displayData();
            });
        });
    });
});
