const func=()=>{
const hex="0123456789ABCDEF"
let color="#"
for(let i=0;i<6;i++){
    color+=hex[Math.floor(Math.random()*16)]
}
return color;
}
let ref=null;
function changebg(){
    document.querySelector('#body').style.backgroundColor=func();
}
document.querySelector('#start').addEventListener('click',()=>{
    if(ref===null){
   ref= setInterval(changebg,1000)
    }
})
document.querySelector('#stop').addEventListener('click',()=>{
    clearInterval(ref);
    ref=null;
})