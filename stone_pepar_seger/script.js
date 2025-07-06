let user_score = 0;
let computer_score = 0;
let choice = document.querySelectorAll(".box");
let msg = document.querySelector("#msg")
let userScorepara = document.querySelector("#user-score");
let compScorepara = document.querySelector("#computer-score");



    const play_Game =(user_Choice)=>{
            console.log("user choice =",user_Choice);
            const compchoice = computer_choice();
            console.log("computer choice =",compchoice);
                if(user_Choice === compchoice){
                    //draw game
                    draw_game();
                }else{
                    let user_win = true;
                        if(user_Choice === "rock"){
                            // computer_choice = scissor / paper
                            user_win = compchoice ==="paper" ? false : true ;
                        }else if (user_Choice === "paper"){
                            //computer_choice = scissor / rock
                            user_win = compchoice === "rock" ? true : false ;
                        }else {
                            //computer_choice = rock / paper
                            user_win = compchoice ==="rock" ? true : false ; 
                        }
                                show_Winner (user_win);
                }
            
        };
    choice.forEach((choice)=>{
        choice.addEventListener("click",()=>{
            const user_Choice = choice.getAttribute("id");
                play_Game(user_Choice);
            });
    });

    const computer_choice = () =>{
        const options =["rock","paper","scissors"];
        const randIdx = Math.floor(Math.random()*3);//create random number for computer choice
            return options[randIdx];
        };
// THIS FUNCTION IS DENOTED THE DRAW
    const draw_game = () => {
        msg.innerText ="This match draw";
        msg.style.backgroundColor = "red";
    }   
    
// THIS FUNCTION IS SHOW WINNER VALUE    
    const show_Winner = (user_win) =>{
        if(user_win){
            user_score++;
            userScorepara.innerText = user_score;
            msg.innerText ="YOU WIN!";
            msg.style.backgroundColor = "green";
        }else{
            computer_score++;
            compScorepara.innerText = computer_score;
            msg.innerText ="COMPUTER WIN!";
            msg.style.backgroundColor = "yellow";
        }
    }


