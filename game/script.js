let score = 0;

let box = document.getElementById('box');
let scoreText = document.getElementById('score');
let resetBtn = document.getElementById('reset');

let colors = ['red', 'yellow', 'green','orange','grey','pink','blue','purple','white','violet','gold','silver','brown','cyan','aqua'];
let max = 100;
let min = 30;


box.onclick = function(){
    score++;
    scoreText.innerHTML = score;

    let randomColor = colors[Math.floor(Math.random() * colors.length)];
    box.style.background = randomColor;

    let size = Math.floor(Math.random()*(max - min + 1)) + min;
     box.style.width = size + 'px';
   box.style.heigth = size + 'px';



    let x = Math.floor(Math.random() * 240);
    let y = Math.floor(Math.random() * 240);

    box.style.left = x + "px";
    box.style.top = y + "px";
}

resetBtn.onclick = function(){
   score = 0;
   scoreText.innerHTML = score;

   box.style.left = '10px';
   box.style.top = '10px';
   box.style.width = '60px';
   box.style.heigth = '60px';
   box.style.background = 'red';

}
