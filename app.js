
let userScore=0
let computerScore=0
let userChoice;
let choices=["rock","paper","scissors"]
let emojis={"rock":"👊","paper":"📝","scissors":"✂"}

function game(){
    const computerChoice=choices[Math.floor(Math.random()*3)]// 0-2 ky darmiyan kchbhi a skhta hai
    let result=''

if(userChoice === computerChoice){
result="its a tie🤝, Try again"
}

else if(userChoice==='rock' && computerChoice==='scissors'||
     userChoice==='paper' && computerChoice==='rock'|| userChoice=== 'scissors' &&  computerChoice=== 'paper'){
result=`you win! you choose ${emojis[userChoice]}  and computer chose ${emojis[computerChoice]}`    
 userScore++                                                                                                                                                                                                                                                                           
}// template literals = '', $()
else{
    result=`computer winns! computer chose ${emojis[computerChoice]}  and  you chose ${emojis[userChoice]}`
    computerScore++
}

document.getElementById("result").innerHTML=result
document.getElementById("score").innerHTML=`Score:you - ${userScore},computer - ${computerScore}`
}