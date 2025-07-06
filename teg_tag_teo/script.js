let boxes = document.querySelectorAll(".box");
let rese_butt = document.querySelector("#reset");
let new_game_button = document.querySelector(".New_game");
let msg_Container = document.querySelector(".winner");
let msg = document.querySelector("#mes");



let turnO = true;


const win_pattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,8],
    [0,4,8],
    [6,4,2]
]

boxes.forEach((box)=>{
        box.addEventListener("click" ,()=>{
            if(turnO===true){
                box.innerText ="O";
                turnO=false
                box.disabled = true;
            }else{
                box.innerText="x";
                turnO=true
                box.disabled = true;
            }
           check_winner (); 
    });
});
const disabled_All_box = ()=>{
    for(let box of boxes){
        box.disabled =true;
    }
}

const enabled_All_box = ()=>{
    for(let box of boxes){
        box.disabled =false;
        box.innerText="";
    }
}

const check_winner =()=>{
    for(let pattern of win_pattern ){
        let position_1 =  boxes[pattern[0]].innerText ;
        let position_2 =  boxes[pattern[1]].innerText ;
        let position_3 =  boxes[pattern[2]].innerText ;

        if(position_1 !="" && position_2 !="" && position_3 !==""){
            if(position_1 === position_2 && position_2 === position_3){
                console.log("winner",position_1);
                disabled_All_box();
                show_winner(position_1);
            }
        }
    }
};

const show_winner = (winner) =>{
    msg_Container.innerText = `Congratulation , Winner is ${winner}`;
    msg_Container.classList.remove("hide");
}

const reset_Game = ()=>{
    true0 = true;
    enabled_All_box();
    msg_Container.classList.add("hide")

};


new_game_button.addEventListener("click",reset_Game);
rese_butt.addEventListener("click",reset_Game);
