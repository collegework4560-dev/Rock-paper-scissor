let msg=document.querySelector("#message");
let user=document.querySelector("#user");
let comp=document.querySelector("#comp");
let userScore=0;
let compScore=0;
const getCompChoice=()=>{
    let option=["rock","paper","scissor"];
    let randomInd=Math.floor(Math.random()*3);
    return option[randomInd];
}
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        msg.innerText="YOU WIN!! YOUR "+userChoice.toUpperCase()+" BEATS "+compChoice.toUpperCase();
        msg.style.backgroundColor="green";
        userScore++;
        user.innerText=userScore;
    }
    else{
        msg.innerText="YOU LOSE "+compChoice.toUpperCase()+" BEATS YOUR "+userChoice.toUpperCase();
        msg.style.backgroundColor="red";
        compScore++;
        comp.innerText=compScore;
    }
}
const drawGame=()=>{
    msg.innerText="GAME DRAW PLEASE PLAY AGAIN";
    msg.style.backgroundColor="yellow";
    msg.style.color="black";
}
const playGame=(userChoice)=>{
    const compChoice=getCompChoice()
    if(userChoice===compChoice){
        drawGame();
    }
    else{
        let  userWin=true;
        if(userChoice==="rock"){
            userWin=compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            userWin=compChoice==="rock"?true:false;
        }
        else if(userChoice==="scissor"){
            userWin=compChoice==="paper"?true:false;
        }
     showWinner(userWin,userChoice,compChoice);
    }
    
}
let choices=document.querySelectorAll(".choice");
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>
    {
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});

