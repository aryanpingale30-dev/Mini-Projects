let gameSeq=[];
let userSeq=[];
let btns=["red","yellow","green","purple"];
let started=false;
let level=0;
let highScore=0;
let h3=document.querySelector("h3");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;
    }
    levelUp();
})

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },150)
};
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },150)
};
function levelUp(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    let randomIdx=Math.floor(Math.random()*4);
    let randomCol=btns[randomIdx];
    let randomBtn=document.querySelector(`.${randomCol}`);
    gameSeq.push(randomCol);
    console.log(gameSeq);
    btnFlash(randomBtn);
};
function checkAns(idx){
    // console.log(`Current Level ${level}`);
    // let idx=level-1;
    if(userSeq[idx]===gameSeq[idx]){
        // console.log("Same value");
        if(userSeq.length===gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        // let highScore=0;
        if(highScore<level){
            highScore=level;
        }
        h3.innerHTML=`Game over <b> Your Score Was ${level} and Your High score is ${highScore} </b><br>Press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";

        },150);
        reset();
    }
}

function btnPress(){
    let btn=this;
    userFlash(btn);
    userColor=btn.getAttribute("id");
    // console.log(userColor);
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}