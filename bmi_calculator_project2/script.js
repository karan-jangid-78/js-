const form=document.querySelector('form')
form.addEventListener('submit',(e)=>{
    e.preventDefault()
    const height=parseInt(document.querySelector('#height').value)
    const weight=parseInt(document.querySelector('#weight').value)
    const results=document.querySelector('#results')
    if(height===''|| height<0 || isNaN(height)){
        results.innerHTML="please give a valid height";
    }
    else if(weight===''|| weight<0 || isNaN(weight)){
        results.innerHTML="please give a valid weight";
    } 
    else{
       const bmi=(weight/((height*height)/10000)).toFixed(2)
       results.innerHTML=`<span>${bmi}</span>`
    }
})
//.value gives you a string even if a user enters a number
//parseInt() convert that string into a number
//preventDefault()-->>Prevents the browser's default action
//like page reloading