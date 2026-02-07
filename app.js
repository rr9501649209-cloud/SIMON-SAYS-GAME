let gameseq=[];
let userseq=[];

let btns=["yellow","red","purple","green"];
 let started=false;
 level=0;
 let HighestScore=(level);
 let h2=document.querySelector("h2");
 document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game is started");
        started=true;

        levelup();
    }
 })


 function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(() => {
      btn.classList.remove("flash");
    }, 250);
 }
 function Userflash(btn){
      btn.classList.add("User-flash");
    setTimeout(() => {
      btn.classList.remove("User-flash");
    }, 250);    
 }

 function levelup(){
  userseq=[];
    level++;
    h2.innerText=`Level ${level}`;
     
let randIdx = Math.floor(Math.random() * btns.length);
let randColor=btns[randIdx];
let randBtn=document.querySelector(`.${randColor}`);
gameseq.push(randColor);
console.log(gameseq);
    btnflash(randBtn);

    
 }

 function checkAns(idx){

  if(idx >= gameseq.length){
    return;
  }


if (userseq[idx]===gameseq[idx]){
  if(userseq.length==gameseq.length){
    setTimeout(levelup,1000);
  }
}
else{
  if(level>HighestScore){
  HighestScore=level;
 }
 h2.innerHTML = `Game Over! your's score was:<b>${level}</b> <br> your's <b>Highest<b> score is ${HighestScore} <br> Press any key to restart `;
  restart();
  document.querySelector("body").style.backgroundColor="red";
  setTimeout (function() {
document.querySelector("body").style.backgroundColor="white";
  },150)
}
 }

 function btnpress(){
   let btn=this;
   Userflash(btn);
   let Usercolor=btn.getAttribute("id");
   console.log(Usercolor);
   userseq.push(Usercolor);
   checkAns(userseq.length-1);
 }
 let allBtns= document.querySelectorAll(".btn");
 for(btn of allBtns){
   btn.addEventListener("click",btnpress);
 }
function restart() {
  started = false;
  gameseq = [];
  userseq=[];
  level = 0;
}

 
