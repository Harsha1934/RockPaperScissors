let uss = 0;
let css = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const us = document.querySelector("#us");
const cs = document.querySelector("#cs");
const getcompch = () =>
{
  const op = ["rock","paper","scissors"];
  const randidx = Math.floor(Math.random()*3);
  return op[randidx];
};
const drawgame = () =>
{
  console.log("game was draw");
  msg.innerText = "Game was draw...play again";
  msg.style.backgroundColor = "darkblue";
}
const showin = (userwin) =>
{
  if(userwin)
  {
    uss++;
    us.innerText = uss;
    console.log("You Won!");
    
    msg.innerText = "You Won!"
    msg.style.backgroundColor = "green";
  }
  else
  {
    css++;
    cs.innerText = css;
    console.log("You lost.");
    msg.innerText = "You Lose."
    msg.style.backgroundColor = "red";
  }
}
const playgame = (usch) => {
  console.log("user choice : ",usch);
  const compch = getcompch();
  console.log("computer choice : ",compch);
  if(usch === compch)
  {
    drawgame();
  }
  else
  {
    let userwin = true;

    if (usch === "rock") {
        userwin = compch === "paper" ? false : true;
    }
    else if (usch === "paper") {
        userwin = compch === "rock" ? true : false;
    }
    else {
        userwin = compch === "rock" ? false : true;
    }

    showin(userwin);
  };
}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const usch = choice.getAttribute("id");
        playgame(usch);
    });
});