let boxes=document.querySelectorAll(".box");
let rstbox=document.querySelector(".reset");
let newgame=document.querySelector(".newgame");
let msg=document.querySelector(".msg");
let msgcontainer=document.querySelector(".msg-container");

let turn0=true;
let count=0;

const resetgame= () => {
    turn0=true;
    enable();
    msgcontainer.classList.add("hide")
}
boxes.forEach((box)=>{
    box.addEventListener("click", () => {
        if(turn0){
            box.innerText="O";
            turn0=false;
        } 
        else{
            box.innerText="X";
            turn0=true;
        }
        
         let iswinner= checkwinner();
        
        count++;
        if(count===9 && !iswinner){
            showdraw();
        }
        box.disabled=true;

    });
});

const patterswin=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const disable=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enable=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const checkwinner = () => {
    for(let pattern of patterswin){
    let posvalue1=boxes[pattern[0]].innerText;
    let posvalue2=boxes[pattern[1]].innerText;
    let posvalue3=boxes[pattern[2]].innerText;
    
     if(posvalue1 !="" && posvalue2 !="" && posvalue3 !=""){
        if(posvalue1 === posvalue2 && posvalue2 === posvalue3 ){
            showwinner(posvalue1);
        }
     }

}
}

const showdraw = () =>{
    msg.innerText=`conguratulation both are genius `;
    msgcontainer.classList.remove("hide");
    disable();

}

const showwinner = (winner) =>{
    msg.innerText=`conguratulation, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disable();
}

newgame.addEventListener("click",resetgame);
rstbox.addEventListener("click",resetgame);