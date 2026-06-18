const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const messageText = document.getElementById("message");

const size = 20;
const tiles = 20;

let forgiven = false;

let infiniteMode = false;

// FEHLTE
let paused = false;

let dx = 1;
let dy = 0;

let score = 0;

let snake = [
    {x:10,y:10},
    {x:9,y:10},
    {x:8,y:10}
];

let food = {
    x:5,
    y:5
};

let specialItem = null;

const romanticItems = [
"🌹",
"💌",
"💍",
"🧸",
"🍫",
"⭐",
"🦋",
"🌸",
"❤️"
];

const romanticTexts = [
"Du bist etwas ganz Besonderes ❤️",
"Mit dir ist jeder Tag schöner ❤️",
"Ich denke oft an dich ❤️",
"Dein Lächeln bedeutet mir viel ❤️",
"Du machst meine Welt heller ❤️",

// HIER WAR EIN FEHLER
"Ich möchte dich glücklicher machen ❤️",

"Ich mag unsere Zeit zusammen ❤️",
"Du fehlst mir ❤️",
"Ich möchte dich wieder glücklich sehen ❤️"
];

function randomPosition(){
    return Math.floor(Math.random()*tiles);
}

function newFood(){

    food.x = randomPosition();
    food.y = randomPosition();

}

function newSpecial(){

    specialItem = {

        x: randomPosition(),
        y: randomPosition(),

        emoji:
        romanticItems[
            Math.floor(
                Math.random()
                *
                romanticItems.length
            )
        ]

    };

    messageText.innerHTML =

    romanticTexts[
        Math.floor(
            Math.random()
            *
            romanticTexts.length
        )
    ];

}

function drawFood(){

    ctx.fillStyle = "red";

    ctx.beginPath();

    ctx.arc(
        food.x*size+10,
        food.y*size+10,
        8,
        0,
        Math.PI*2
    );

    ctx.fill();

}

function drawSpecial(){

    if(!specialItem) return;

    ctx.font = "20px Arial";

    ctx.fillText(
        specialItem.emoji,
        specialItem.x*size,
        specialItem.y*size+18
    );

}

function drawSnake(){

    ctx.fillStyle = "#ff4f9a";

    snake.forEach(part=>{

        ctx.fillRect(

            part.x*size,
            part.y*size,

            size,
            size

        );

    });

}

function moveSnake(){

    let head = {

        x: snake[0].x + dx,
        y: snake[0].y + dy

    };

    // durch Wände gehen

    if(head.x<0) head.x=tiles-1;
    if(head.x>=tiles) head.x=0;

    if(head.y<0) head.y=tiles-1;
    if(head.y>=tiles) head.y=0;

    snake.unshift(head);

    // Kollision mit sich selbst

    for(let i=1;i<snake.length;i++){

        if(

            snake[i].x===head.x &&
            snake[i].y===head.y

        ){

            clearInterval(gameLoop);

            if(
                confirm(
                    "Oh nein! 🥺\n\nNoch einmal versuchen und bis 69 kommen?"
                )
            ){

                location.reload();

            }

            // FEHLTE
            return;

        }

    }

    if(
        head.x===food.x &&
        head.y===food.y
    ){

        score++;

        scoreText.innerHTML =
        "Punkte: " + score + " / 20";

        newFood();

        if(
            score>0 &&
            score%10===0
        ){

            newSpecial();

        }

    }

    else if(

        specialItem &&
        head.x===specialItem.x &&
        head.y===specialItem.y

    ){

        score++;

        scoreText.innerHTML =
        "Punkte: " + score + " / 20";

        specialItem = null;

        createConfetti();

        // FEHLTE
        newFood();

    }

    else{

        snake.pop();

    }

}

function draw(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    if(specialItem){

        drawSpecial();

    }
    else{

        drawFood();

    }

    drawSnake();

}

function update(){

    if(paused){

        return;

    }

    moveSnake();

    draw();

    if(

        score>=20 &&
        !infiniteMode

    ){

        clearInterval(gameLoop);

        endGame();

    }

}

document.getElementById("pauseButton").onclick=()=>{

    paused=!paused;

    if(paused){

        document.getElementById(
            "pauseButton"
        ).innerHTML="▶️ Weiter";

    }
    else{

        document.getElementById(
            "pauseButton"
        ).innerHTML="⏸ Pause";

    }

};

document.addEventListener("keydown",e=>{

    if(e.key==="ArrowUp" && dy!==1){

        dx=0;
        dy=-1;

    }

    if(e.key==="ArrowDown" && dy!==-1){

        dx=0;
        dy=1;

    }

    if(e.key==="ArrowLeft" && dx!==1){

        dx=-1;
        dy=0;

    }

    if(e.key==="ArrowRight" && dx!==-1){

        dx=1;
        dy=0;

    }

    if(e.code==="Space"){

        paused=!paused;

        if(paused){

            document.getElementById(
                "pauseButton"
            ).innerHTML="▶️ Weiter";

        }
        else{

            document.getElementById(
                "pauseButton"
            ).innerHTML="⏸ Pause";

        }

    }

});

document.getElementById("up").onclick=()=>{

    if(dy!==1){

        dx=0;
        dy=-1;

    }

};

document.getElementById("down").onclick=()=>{

    if(dy!==-1){

        dx=0;
        dy=1;

    }

};

document.getElementById("left").onclick=()=>{

    if(dx!==1){

        dx=-1;
        dy=0;

    }

};

document.getElementById("right").onclick=()=>{

    if(dx!==-1){

        dx=1;
        dy=0;

    }

};


// WICHTIG:
// NICHT const gameLoop
// weil später ein neues setInterval()
// gestartet wird

let gameLoop = setInterval(

    update,

    150

);

// ===== Herzen im Hintergrund =====

function createHeart() {

    let heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.fontSize =
        (20 + Math.random()*40) + "px";

    heart.style.animationDuration =
        (7 + Math.random()*5) + "s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },12000);

}

setInterval(createHeart,800);


// ===== Infinity-Modus =====

function askInfinity(){

    if(confirm(
        "∞ Infinity-Modus starten?\n\nJetzt ohne Limit spielen ❤️"
    )){

        infiniteMode = true;

        overlay.style.display = "none";

        document.getElementById(
            "happyScreen"
        ).style.display = "none";

        gameLoop = setInterval(update,150);

    }

}


// ===== Konfetti =====

function createConfetti(){

    const colors = [
        "#ff4f9a",
        "#ffb6d9",
        "#ffd700",
        "#87cefa",
        "#90ee90"
    ];

    for(let i=0;i<100;i++){

        let c = document.createElement("div");

        c.className = "confetti";

        c.style.left =
            Math.random()*100+"vw";

        c.style.background =
            colors[
                Math.floor(
                    Math.random()*colors.length
                )
            ];

        c.style.animationDuration =
            (2+Math.random()*2)+"s";

        document.body.appendChild(c);

        setTimeout(()=>{
            c.remove();
        },4000);

    }

}


// ===== Entschuldigungen =====

const apologies = [

`Es tut mir wirklich leid ❤️

Ich weiß, dass ich Fehler gemacht habe.
Du bedeutest mir sehr viel und ich hoffe,
dass du mir verzeihen kannst.`,

`Bitte gib mir noch eine Chance ❤️

Ich möchte es besser machen und aus meinen
Fehlern lernen.
Du bist mir sehr wichtig.`,

`Ich bitte dich wirklich von Herzen ❤️

Ich vermisse dich sehr stark.
Ich habe wirklich viel Mühe da reingesteckt
und die ganze Nacht programmiert.

Du bedeutest mir unglaublich viel.`,

`Es tut mir unendlich leid ❤️

Falls du mir noch nicht verzeihen kannst,
werde ich weiterhin versuchen,
es wieder gut zu machen
und denke mir noch etwas aus.`

];

let noCounter = 0;

const overlay =
document.getElementById("overlay");

const popupText =
document.getElementById("popupText");

const yesButton =
document.getElementById("yesButton");

const noButton =
document.getElementById("noButton");


// ===== Spielende =====

function endGame(){

    overlay.style.display = "flex";

    popupText.innerHTML = apologies[0];

}


// ===== Ja =====

yesButton.onclick = ()=>{

    forgiven = true;

    overlay.style.display = "none";

    document.getElementById(
        "happyScreen"
    ).style.display = "flex";

    createConfetti();

    // EINMAL reicht
    setTimeout(()=>{

        askInfinity();

    },3000);

};


// ===== Nein =====

noButton.onclick = ()=>{

    noCounter++;

    if(noCounter < 4){

        popupText.innerHTML =
            apologies[noCounter];

    }

    else{

        popupText.innerHTML =

`Es tut mir leid ❤️

Falls du mir noch nicht verzeihen kannst,
verstehe ich das.

Ich werde mir eine andere Entschuldigung
überlegen und weiterhin versuchen,
es wieder gut zu machen ❤️

Danke für das Ladekabel.
Ich überlege mir noch,
was ich dir dafür gebe.

Schreibe mir bitte,
ob du mir inzwischen verziehen hast.

Das Spiel ist komplett lokal,
ich bekomme nicht mit,
was du auswählst ❤️`;

        noButton.style.display = "none";

        yesButton.innerHTML =
            "Infinity-Modus ∞";

        yesButton.onclick = ()=>{

            overlay.style.display = "none";

            infiniteMode = true;

            gameLoop = setInterval(
                update,
                150
            );

        };

    }

};
