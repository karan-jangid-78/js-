let randomnumber=parseInt(Math.random()*100 +1)
console.log(randomnumber)
const submit=document.querySelector('#subt')
const input=document.querySelector('#guessfield')
const guess_slot=document.querySelector('.guesses')
const remaining=document.querySelector('.lastresult')
const LowOrHigh=document.querySelector('.LowOrHigh')
const start_over=document.querySelector('.resultparas')
let prevarr=[]
let no_of_guess=1;
let playgame=true;
const p=document.createElement('p')
if(playgame){
    submit.addEventListener('click',(e)=>{
        e.preventDefault();
        const guess=parseInt(input.value)
        validateguess(guess);
    })
}
function validateguess(guess){
        if(isNaN(guess) || guess<1 || guess>100){
            alert('Please enter a valid number')
        }
        else{
            prevarr.push(guess)
            if(no_of_guess>10){
                displayguess(guess);
                displaymessage(`Game Over and the random number was ${randomnumber}`);
                endgame();
            }
            else{
                displayguess(guess);
                checkguess(guess);
            }
        }
}
function displayguess(guess){
    input.value=''
    guess_slot.innerHTML+=`${guess},`
    no_of_guess++;
    remaining.innerHTML=`${11-no_of_guess}`
}
function displaymessage(message){
    LowOrHigh.innerHTML=`<h2>${message}</h2>`
}
function endgame(){
    input.value=''
    input.setAttribute('disabled','')
    p.classList.add('button')
    p.innerHTML=`<h2 id="newgame">Start new game</h2>`
    start_over.appendChild(p)
    playgame=false;
    newgame();
}
function newgame(){
    const newgamebutton=document.querySelector('#newgame')
    newgamebutton.addEventListener('click',(e)=>{
        randomnumber=parseInt(Math.random()*100 +1)
        prevarr=[]
        no_of_guess=1
        guess_slot.innerHTML=''
        remaining.innerHTML=`${11-no_of_guess}`
        input.removeAttribute('disabled')
        start_over.removeChild(p)
        playgame=true;
    })
}
function checkguess(guess){
    if(guess===randomnumber){
        displaymessage(`You guessed it right`)
    }    
    else if(guess<randomnumber){
        displaymessage(`Guessed number is low`)
    }
    else if(guess>randomnumber){
        displaymessage(`Guessed number is high`)
    }
}
//input.setAttribute('disabled','')
//p.classList.add('button')
//input.removeAttribute('disabled')
//start_over.removeChild(p)
//setAttribute('class', '...') 
//→ Sets/replaces the complete class attribute.
//classList.add('...') 
//→ Adds a class while keeping existing classes.