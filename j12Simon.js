// 1.keypress=game start
// 2.buton flash +level1
// 3.btn press=> check wheather user sequence is equaal to game seq


//1.step 1
let gameSeq=[];
let userSeq=[];


let btns=["yellow","red","purple","green"]
let started=false;
let level=0;
let h2=document.querySelector('h2');
document.addEventListener("keypress",function(){
   if(started==false){
    console.log("game started");
    started=true;
    levelup();
   } 
})

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },200);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash")
    },200);
}

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;
    // random button choose
    let randinx=Math.floor(Math.random()*3);
    let randomcol=btns[randinx];
    let randombtn=document.querySelector(`.${randomcol}`)
    // console.log(randinx);
    // console.log(randomcol);
    // console.log(randombtn);
    gameSeq.push(randomcol);
    console.log(gameSeq);
    btnFlash(randombtn);
}
function checkAns( indx){
    // console.log("current level is:"+level);
    if(userSeq[indx]===gameSeq[indx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000);
        }
    }
    else{
        h2.innerHTML=`Game Over!! your score is<b> ${level} </b><br>press any key start`;
        document.body.style.backgroundColor='red';
        setTimeout(function(){
            document.body.style.backgroundColor='white';
        },300);
        reset();
    }

}


function btnPresed(){
    // console.log(this);
    let btn=this
    userFlash(btn);
    // console.log(btn.getAttribute("id"))
    let usercol=btn.getAttribute("id");
    userSeq.push(usercol);
    checkAns(userSeq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener('click',btnPresed);
}
function reset(){
    started=false;
    level=0;
    gameSeq=[];
    userSeq=[];
}