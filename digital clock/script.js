const q=document.querySelector('#clock')
setInterval(()=>{
const date=new Date();
q.innerHTML=date.toLocaleTimeString();
},1000)
//setInterval runs a particluar function in given milliseconds