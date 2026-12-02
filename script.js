 function actionbutton(){
  let t1_score = document.getElementById("team1score");
  let t1_actual_score = t1_score.innerText;
  t1_score.innerText = parseInt(t1_actual_score) + 1;
 }
 let button = document.getElementById("team1score");
 button.addEventListener("click",actionbutton);


 function actionbutton1(){
  let t2_score = document.getElementById("team2score");
  let t2_actual_score = t2_score.innerText;
  t2_score.innerText = parseInt(t2_actual_score) + 1;
 }
 let button1 = document.getElementById("team2score");
 button1.addEventListener("click",actionbutton1);