
let userScore=0;
let compScore=0;
const usrscore=document.querySelector("#user-score");
const cmpscore=document.querySelector("#comp-score");

const msg=document.querySelector("#msg");
const genCompChoice=()=>{
    const option=["rock","paper","scissors"];
    const compChoice = Math.floor(Math.random()*3);
    return option[compChoice];
};
const drawGame=()=>{
console.log("Game was draw");
msg.innerText="Match draw .play again ";
msg.style.backgroundColor="blueviolet";

};
const showWinner=(userWin,userChoice,compChoice)=>{
if(userWin){
    userScore++;
    console.log("You win");
    msg.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor="green";
    usrscore.innerText=userScore;
    
}
else{
    compScore++;
    console.log("You loose")
    msg.innerText=`You loose, ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor="red";}
    cmpscore.innerText=compScore;
    
};

const playGame =(userChoice)=>{
console.log("User choice is ",userChoice);
const compchoice=genCompChoice();
console.log("Comp choice is ",compchoice);
if(userChoice===compchoice){
drawGame();
}else{
    let userWin =true;
    if(userChoice==="rock"){
        userWin = compchoice==="paper"?false:true;}
    else if(userChoice==="paper"){
        userWin=compchoice==="scissors"?false:true;}
    else{
        userWin=compchoice==="rock"?false:true;}
    showWinner(userWin,userChoice,compchoice);
}
};


const choices=document.querySelectorAll(".choice");
choices.forEach((choice)=>{
    
    choice.addEventListener("click",()=>{
      const userChoice=choice.getAttribute("id");
      //console.log("choice was clicked",userChoice);
      playGame(userChoice);
    })
});