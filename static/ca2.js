let canvas;
let context;

let fpsInterval = 1000 / 30; //the denominator is frames per second
let now;
let then = Date.now();
let request_id;

let outcome = document.querySelector("#lives");
outcome.innerHTML = "Lives: " + " ❤ ❤ ❤";
let lives = 3;



let score = 0;
let floor;

let moveLeft = false;
let moveRight = false;
let moveUp = false;
let moveDown = false;
let Shoot = false;
let CactusShoot = false;

let CactusMoveLeft = false;
let CactusMoveRight = false;
let CactusMoveUp = false;
let CactusMoveDown = false;

let playerImageF = new Image();
let playerImageR = new Image();
let playerImageL = new Image();
let playerImageB = new Image();
let playerImage = playerImageF;

let CactusF = new Image();
let CactusR = new Image();
let CactusL = new Image();
let CactusL2 = new Image();
let CactusB = new Image();
let CactusImage = CactusR;

let bulletImage = new Image();
let backgroundImage = new Image();

let audio = new Audio();

let tileSize = 50;

let player = {
    x: 0,
    y: 0,
    width: 48,
    height: 44,
    width2: 48 * 1.5,
    height2: 44 * 1.5,
    frameX: 0,
    frameY: 0,
    xChange: 0,
    yChange: 0,
};

let cacti = []

make_cacti();



let mega_cactus = {
    image: CactusR,
    x: 0,
    y: 135,
    width: 40,
    height: 40,
    width2: 40 * 1.5,
    height2: 40 * 1.5,
    frameX: 0,
    frameY: 0,
    xChange: 1,
    yChange: 1,

};

cacti.push(mega_cactus);

let bullet = {
    x: 0,
    y: 0,
    width: 8,
    height: 8,
    yChange: 30,
    xChange: 30
}



let Cbullet = {
    x: 0,
    y: 0,
    width: 8,
    height: 8,
    yChange: 10,
    xChange: 10
}



document.addEventListener("DOMContentLoaded", init, false);

function init() {
    canvas = document.querySelector("canvas");
    context = canvas.getContext("2d");

    floor = canvas.height - 50;
    player.x = canvas.width / 2;
    player.y = floor - player.height;




    //next.addEventListener("click", next_level, false);
    window.addEventListener("keydown", activate, false);
    window.addEventListener("keyup", deactivate, false);

    load_assets([
        { "var": CactusF, "url": "static/Cactus_F.png" },
        { "var": CactusB, "url": "static/Cactus_B.png" },
        { "var": CactusR, "url": "static/Cactus_R.png" },
        { "var": CactusL, "url": "static/Cactus_L.png" },
        { "var": CactusL2, "url": "static/Cactus_L2.png" },
        { "var": playerImageF, "url": "static/player_front.png" },
        { "var": playerImageB, "url": "static/player_back.png" },
        { "var": playerImageR, "url": "static/player_side_r.png" },
        { "var": playerImageL, "url": "static/player_side_l.png" },
        { "var": bulletImage, "url": "static/explode.png" },
        { "var": backgroundImage, "url": "static/Atlas.png" },
        { "var": audio, "url": "static/lassolady.ogg" }
    ], draw);// once u have the canvas and the painter call the draw func to start drawing

}

let has_clicked;
window.addEventListener('click', () => { has_clicked = true; });
window.addEventListener('touchstart', () => { has_clicked = true; });

function playSound() {
    if (!has_clicked)
        return;
    // insert the play code, for ex yours:
    audio.play(); audio.loop = true;
}

//above section taken from https://stackoverflow.com/questions/54719283/google-chrome-uncaught-in-promise-domexception-while-playing-audio
//to prevent a DOM error with the audio


function draw() {

    request_id = window.requestAnimationFrame(draw);

    playSound();

    let now = Date.now();
    let elapsed = now - then;
    if (elapsed <= fpsInterval) {
        return;
    }
    then = now - (elapsed % fpsInterval);


    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#ADD8E6";
    context.fillRect(0, 0, canvas.width, canvas.height);


    //drawing the background

    for (let x = 0; x < 650; x += 50) {
        for (let y = 50; y < 450; y += 50) {
            context.drawImage(backgroundImage,
                450, 540, tileSize, tileSize,
                0 + x, canvas.height - y, tileSize, tileSize);
        }
    };

    for (let x = 0; x < 650; x += 50) {

        context.drawImage(backgroundImage,
            450, 560, tileSize, tileSize,
            0 + x, canvas.height - 48, tileSize, tileSize);
    };

    for (let x = 0; x < 700; x += 50) {

        context.drawImage(backgroundImage,
            600, 432, 48, 20,
            -50 + x, 127, 60, 30);
    };

    context.drawImage(backgroundImage,
        0, 190, 235, 145,
        0, 0, 270, 165);

    context.drawImage(backgroundImage,
        140, 0, 285, 145,
        280, 0, 350, 165);



    //drawing the player

    context.drawImage(playerImage,
        player.width * player.frameX,
        player.height * player.frameY,
        player.width,
        player.height,
        player.x,
        player.y,
        player.width * 1.5,
        player.height * 1.5);


    //drawing the enemies

    for (let cactus of cacti) {

        context.drawImage(cactus.image,
            cactus.width * cactus.frameX,
            cactus.height * cactus.frameY,
            cactus.width,
            cactus.height,
            cactus.x,
            cactus.y,
            cactus.width * 1.5,
            cactus.height * 1.5);
    }




    //making the bullets
    context.fillStyle = "white";
    context.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);

    context.fillStyle = "black";
    context.fillRect(Cbullet.x, Cbullet.y, Cbullet.width, Cbullet.height);


    ///changing player image when moving
    if (moveRight || moveUp || moveDown) {
        player.frameX = (player.frameX) % 6;
    }


    if (moveLeft) {
        playerImage = playerImageL;
        player.xChange = player.xChange - 0.5;
        player.frameY = 1;
        player.frameX += 1;
        player.frameX = (player.frameX) % 6;
    }

    if (moveRight) {
        playerImage = playerImageR;
        player.xChange = player.xChange + 0.5;
        player.frameY = 1;
        player.frameX += 1;
    }

    if (moveUp) {
        playerImage = playerImageB;
        player.frameX += 1;
        player.yChange = player.yChange - 0.5;
    }

    if (moveDown) {
        playerImage = playerImageF;
        player.yChange = player.yChange + 0.5;
        player.frameY = 1;
        player.frameX += 1;
    }

    if (Shoot) {
        player.frameY = 2;
        player.frameX += 1;
        player.frameX = (player.frameX + 1) % 6;

    }

    player.x = player.x + player.xChange;
    player.y = player.y + player.yChange;

    player.xChange = player.xChange * 0.9 //friction
    player.yChange = player.yChange * 0.9 // friction


    //player going off left or right
    if (player.x <= 0) {
        player.x = 0;


    } else if (player.x + player.width2 >= canvas.width) {
        player.x = canvas.width - player.width2;
        //if gone of right
    }

    if (player.y <= 135) {
        player.y = 135;
        //if gone off top

    } else if (player.y + player.height2 > canvas.height) {
        player.y = canvas.height - player.height2;

        //if gone off bottom
    }

    ChasePlayer();
    Collide();
    shootBullet();

    CactusShoot = true;
    if (CactusShoot) {
        CactusShootBullet();
    }
    CactusShoot = false;

    if (cacti.includes(mega_cactus)) {

    }

    else {
        Cbullet.x = 0;
        Cbullet.y = 0 - Cbullet.height;
        Cbullet.xChange = 0;
        Cbullet.yChange = 0;
    }

    let score_result = document.querySelector("#score");
    score_result.innerHTML = "Score: " + score;

    if (score === 4) {
        let score_result = document.querySelector("#score");
        score_result.innerHTML = "Score: " + score + " YOU WIN!!!";
        let next_level = document.querySelector("#next_level");
        next_level.innerHTML = "Next Level Here";
        stop();
    }


}



let Shot = false;


function shootBullet() {

    if (Shoot && (Shot === false) && playerImage === playerImageB) {
        bullet.x = player.x + player.width2 / 2 - bullet.width / 2;
        bullet.y = player.y;
        Shot = true;
    }

    else if (Shoot && Shot === false && playerImage === playerImageF) {
        bullet.x = player.x + player.width2 / 3;
        bullet.y = player.y + player.height2;
        Shot = true;
    }

    else if (Shoot && Shot === false && playerImage === playerImageR) {
        bullet.x = player.x + player.width2;
        bullet.y = player.y + player.height2 / 2;
        Shot = true;
    }

    else if (Shoot && Shot === false && playerImage === playerImageL) {
        bullet.x = player.x;
        bullet.y = player.y + player.height2 / 2;
        Shot = true;
    }

    if (Shoot && Shot && playerImage === playerImageB) {
        bullet.y = bullet.y - bullet.yChange;
    }

    else if (Shoot && Shot && playerImage === playerImageF) {
        bullet.y = bullet.y + bullet.yChange;
    }

    else if (Shoot && Shot && playerImage === playerImageR) {
        bullet.x = bullet.x + bullet.xChange;
    }

    else if (Shoot && Shot && playerImage === playerImageL) {
        bullet.x = bullet.x - bullet.xChange;
    }

    if (bullet.y < 135 || bullet.y > canvas.height || bullet.x < 0 || bullet.x > canvas.width) {
        Shoot = false;
        Shot = false;
    }

    for (let cactus of cacti) {
        if (bullet.x + bullet.width > cactus.x && bullet.x < cactus.x + cactus.width && bullet.y + bullet.height > cactus.y && bullet.y < cactus.y + cactus.height) {
            Shoot = false;
            Shot = false;
            score += 1;
            cactus.image = CactusF;
            cactus.frameY = 3;

            let index = cacti.indexOf(cactus);
            cacti.splice(index, 1);

            if (cacti.length === 0) {
                let score_result = document.querySelector("#score");
                score_result.innerHTML = "Score: " + score + "YOU WIN !!";
                stop();
            }

        }
    }


    if (Shot === false && Shoot === false) {
        bullet.y = 0 - bullet.height;
        bullet.x = 0;
    }



}

let CactusShot = false;

function CactusShootBullet() {

    if (CactusShoot) {

        if (mega_cactus.image === CactusL) {
            mega_cactus.image = CactusL2;
        }

        if (CactusShoot === true && (CactusShot === false)) {

            if (mega_cactus.image === CactusL) {
                mega_cactus.image = CactusL2;
                Cbullet.x = mega_cactus.x;
                Cbullet.y = mega_cactus.y + mega_cactus.height2 / 2;
                CactusShot = true;
            }


            else if (mega_cactus.image === CactusB) {
                Cbullet.x = mega_cactus.x + mega_cactus.width2 / 2 - Cbullet.width / 2;
                Cbullet.y = mega_cactus.y;
                Shot = true;
            }

            else if (mega_cactus.image === CactusF) {
                Cbullet.x = mega_cactus.x + mega_cactus.width2 / 3;
                Cbullet.y = mega_cactus.y + mega_cactus.height2;
                CactusShot = true;
            }

            else if (mega_cactus.image === CactusR) {
                Cbullet.x = mega_cactus.x + mega_cactus.width2;
                Cbullet.y = mega_cactus.y + mega_cactus.height2 / 2;
                CactusShot = true;
            }
        }
        mega_cactus.frameY = 2;
        mega_cactus.frameX += 1;
        mega_cactus.frameX = (mega_cactus.frameX) % 11;

        if (CactusShoot && CactusShot && mega_cactus.image === CactusB) {
            Cbullet.y = Cbullet.y - Cbullet.yChange;
        }

        else if (CactusShoot && CactusShot && mega_cactus.image === CactusF) {
            Cbullet.y = Cbullet.y + Cbullet.yChange;
        }

        else if (CactusShoot && CactusShot && mega_cactus.image === CactusR) {
            Cbullet.x = Cbullet.x + Cbullet.xChange;
        }

        else if (CactusShoot && CactusShot && mega_cactus.image === CactusL2) {
            Cbullet.x = Cbullet.x - Cbullet.xChange;
        }

        if (Cbullet.y < 135 || Cbullet.y > canvas.height || Cbullet.x < 0 || Cbullet.x > canvas.width) {
            CactusShoot = false;
            CactusShot = false;
        }

        if (Cbullet.x + Cbullet.width > player.x && Cbullet.x < player.x + player.width && Cbullet.y + Cbullet.height > player.y && Cbullet.y < player.y + player.height) {
            Shoot = false;
            Shot = false;
            Cbullet.y = 0 - Cbullet.height;
            Cbullet.x = 0;
            playerImage = playerImageF;
            player.frameY = 4;
            Score();
        }


        if (CactusShot === false && CactusShoot === false) {
            Cbullet.y = 0 - Cbullet.height;
            Cbullet.x = 0;


        }
    }


}




function activate(event) {
    let key = event.key;
    if (key === "ArrowLeft") {
        moveLeft = true;
    }
    else if (key === "ArrowRight") {
        moveRight = true;
    }
    else if (key === "ArrowUp") {
        moveUp = true;
    }
    else if (key === "ArrowDown") {
        moveDown = true;
    }

    else if (key === " ") {
        Shoot = true;


    }
}


function make_cacti() {



    for (let x = 0; x < 4; x += 1) {
        let cactus = {
            image: CactusR,
            x: 0,
            y: randint(136, 550),
            width: 40,
            height: 40,
            width2: 40 * 1.5,
            height2: 40 * 1.5,
            frameX: 0,
            frameY: 0,
            xChange: randint(0, 5),
            yChange: randint(0, 5),

        };

        cacti.push(cactus)
    }



}
function deactivate(event) {
    let key = event.key;
    if (key === "ArrowLeft") {
        moveLeft = false;
    }
    else if (key === "ArrowRight") {
        moveRight = false;
    }
    else if (key === "ArrowUp") {
        moveUp = false;
    }
    else if (key === "ArrowDown") {
        moveDown = false;
    }

}


function Collide() {


    for (let cactus of cacti) {


        if (player.x > cactus.width + cactus.x ||
            cactus.x > player.width2 + player.x ||
            player.y > cactus.height + cactus.y ||
            cactus.y > player.height2 + player.y) {

            
            return false;
        }

        else {
            
            Score();
            return true;
        }

    }
}





function Score() {



    if (lives === 3) {
        outcome.innerHTML = "Lives: ❤ ❤";
        outcome.style = "color:orange;"
        
    }


    else if (lives === 2) {
        outcome.innerHTML = "Lives: ❤";
        outcome.style = "color:red;"
    }



    else if (lives == 1) {
        outcome.innerHTML = "Lives: 0, YOU LOST";
        outcome.style = "color:black;"
        stop();
    }

    console.log(lives);
    lives -= 1;
}



function ChasePlayer() {
    for (let cactus of cacti) {

        CactusMoveLeft = false;
        CactusMoveUp = false;
        CactusMoveDown = false;
        CactusMoveRight = false;

        //Setting the cacti to follow the player

        if (player.x > cactus.x) {
            CactusMoveRight = true;
        }

        if (player.x < cactus.x) {
            CactusMoveLeft = true;
        }

        if (player.y < cactus.y) {
            CactusMoveUp = true;
        }

        if (player.y > cactus.y) {
            CactusMoveDown = true;
        }

        //getting the cacti to move and frames

        if (CactusMoveDown || CactusMoveUp || CactusMoveRight) {
            cactus.frameY = 1;
            cactus.frameX += 1;
            cactus.frameX = cactus.frameX % 9;
        }


        if (CactusMoveDown === true) {
            cactus.image = CactusF;
            cactus.yChange += .05;
        }

        if (CactusMoveUp === true) {
            cactus.image = CactusB;
            cactus.yChange -= .05;
        }

        if (CactusMoveLeft === true) {
            cactus.image = CactusL;
            cactus.xChange -= .05;
            cactus.frameX = cactus.frameX % 4;
        }

        if (CactusMoveRight === true) {
            cactus.image = CactusR;
            cactus.xChange += .05;
        }

        //stopping the cacti from going off the screen

        if (cactus.x <= 0) {
            cactus.x = 0;
        }

        else if (cactus.x + cactus.width2 >= canvas.width) {
            cactus.x = canvas.width - cactus.width2;
            //if gone of right
        }

        if (cactus.y <= 135) {
            cactus.y = 135;
            //if gone off top
        }

        else if (cactus.y + cactus.height2 > canvas.height) {
            cactus.y = canvas.height - cactus.height2;
            //if gone off bottom
        }


        //updating

        cactus.x = cactus.x + cactus.xChange;
        cactus.y = cactus.y + cactus.yChange;

        cactus.xChange = cactus.xChange * 0.95 //friction
        cactus.yChange = cactus.yChange * 0.95
    }

}



function load_assets(assets, callback) {
    let num_assets = assets.length;
    let loaded = function () {
        console.log("loaded");
        num_assets = num_assets - 1;
        if (num_assets == 0) {
            callback();
        }
    };

    for (let asset of assets) {
        let element = asset.var;
        if (element instanceof HTMLImageElement) {
            console.log("img");
            element.addEventListener("load", loaded, false);
        }
        else if (element instanceof HTMLAudioElement) {
            console.log("audio");
            element.addEventListener("canplaythrough", loaded, false);
        }
        element.src = asset.url;
    }



}


function stop() {

    window.removeEventListener("keyup", activate, false);
    window.removeEventListener("keydown", activate, false);
    window.cancelAnimationFrame(request_id);
    Cbullet.y = 0 - Cbullet.height;
    Cbullet.x = 0;
    let play_again = document.querySelector("#play_again");
    play_again.innerHTML = "Play Again";

}

//no built in randint func in js so this is it
function randint(min, max) {
    return Math.round(Math.random() * (max - min)) + min;
}

