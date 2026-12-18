const personagens = [
    ["agua", 280, 105, 220],
    ["eletrica", 150, 200, 120],
    ["fogo", 200, 180, 150],
    ["gelo", 200, 130, 150],
    ["gravidade", 10000, 20, 2000],
    ["lutador", 200, 200, 150],
    ["planta", 120, 200, 100]
];
let player1 = 0;
let player1hp = 0;
let player1ap = 0;
let player1df = 0;
let player1dft = 0;
let player2 = 0;
let player2hp = 0; 
let player2ap = 0;
let player2df = 0;
let player2dft = 0;
let click = 0;
let round = 1;
const tag = document.getElementsByClassName("tag");
const ataque = document.getElementById("ataque");
const defesa = document.getElementById("defesa");
const div = document.getElementsByTagName("div");
const hp = document.querySelectorAll(".HP");
const atk = document.getElementsByClassName("atk");
const dfs = document.getElementsByClassName("dfs");
let acaoP1 = "0";
let acaoP2 = "0";



// Define Personagens dos Players
for (let i = 0; i < 7; i++) {
    tag[i].addEventListener("markerFound", (event) => {
        console.log("entro event listener");
        if (player1 === 0) {
            console.log("entro player1 === 0");
            player1 = personagens[i][0];
            player1hp = personagens[i][1];
            player1ap = personagens[i][2];
            player1df = personagens[i][3];
            player1dft = player1df;
        } else {
            if (player2 === 0 || player1 !== i) {
                console.log("entro player2 === 0");
                player2 = personagens[i][0];
                player2hp = personagens[i][1];
                player2ap = personagens[i][2];
                player2df = personagens[i][3];
                player2dft = player2df;
            }
        }
    })
}



// Registra ação de Ataque
ataque.addEventListener("click", (event) => {
     console.log("entro event click");
    if (round <= 10) {
        if (click % 2 == 0) {
            acaoP1 = true;
            console.log("acaop1 ata");
            click++;
        } else {
            if (click % 2 === 1) {
                acaoP2 = true;
                console.log("acaop2 ata");
                click++;
            }
        }
    }
});
// Registra ação de Defesa
defesa.addEventListener("click", (event) => {
    console.log("entro event click");
    if (round <= 10) {
        if (click % 2 == 0) {
            acaoP1 = false;
            console.log("acaop1 def");
            click++;
        } else {
            if (click % 2 === 1) {
                acaoP2 = false;
                console.log("acaop2 def");
                click++;
            }
        }
    }
});
function loop2 (){
// Ativa quando ambos selecionam suas ações
if (acaoP1 !== "0" && acaoP2 !== "0" && round <= 10) {
    console.log("entro if1");
    // Ambos defenden
    if (acaoP1 = false && acaoP2 == false) {
        console.log("entro fal fal");
        acaoP1 = "0";
        acaoP2 = "0";
        round++;
    }
    // Ambos Atacam
    if (acaoP1 = true && acaoP2 == true) {
        console.log("entro tru tru");
        player1hp = player1hp - player2ap;
        player2hp = player2hp - player1ap;
        if (player1dft + (player1df / 2) <= player1df) {
            player1dft = player1df;
        } else {
            player1dft = player1dft + (player1df / 2);
        }
        if (player2dft + (player2df / 2) <= player1df) {
            player2dft = player2df;
        } else {
            player2dft = player2dft + (player2df / 2);
        }
        acaoP1 = "0";
        acaoP2 = "0";
        round++;
    }
    // Player1 Ataca e Player2 Defende
    if (acaoP1 = true && acaoP2 == false) {
        console.log("entro tru fal");
        if (player2dft <= player1ap) {
            player2hp = player2hp - (player1ap - player2dft);
            player2dft = 0;
        } else {
            player2dft = player2dft - player1ap;
        }
        if (player1dft + (player1df / 2) <= player1df) {
            player1dft = player1df;
        } else {
            player1dft = player1dft + (player1df / 2);
        }
        acaoP1 = "0";
        acaoP2 = "0";
        round++;
    }
    // Player1 Defende e Player2 Ataca
    if (acaoP1 = false && acaoP2 == true) {
        console.log("entro fal tru");
        if (player1dft <= player2ap) {
            player1hp = player1hp - (player2ap - player1dft);
            player1dft = 0;
        } else {
            player1dft = player1dft - player2ap;
        }
        if (player2dft + (player2df / 2) <= player2df) {
            player2dft = player2df;
        } else {
            player2dft = player2dft + (player2df / 2);
        }
        acaoP1 = "0";
        acaoP2 = "0";
        round++;
    }

}

// Define vencedor ou Empate 
if (round > 10 || player1hp <= 0 && player2hp <= 0 ){
    console.log("entro emp");
    status = "Empate";
    botao = "Reiniciar";
} else {
    if (player1hp <= 0){
        console.log("entro vit2");
        status = "Vitória Player 2!";
        botao = "Reiniciar";
    }
    if (player2hp <= 0){
        console.log("entro vit1");
        status = "Vitória Player 1!";
        botao = "Reiniciar";
    }
    botao = "Próximo Round";
}
    requestAnimationFrame(loop2);
}
loop2();
function loop (){
hp[0].textContent = player1hp;
hp[1].textContent = player2hp;
atk[0].textContent = player1ap;
atk[1].textContent = player2ap;
dfs[0].textContent = player1dft;
dfs[1].textContent = player2dft;
requestAnimationFrame(loop);
}
loop();