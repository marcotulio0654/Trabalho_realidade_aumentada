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
const tag = document.getElementsByTagName("a-marker");
const ataque = document.getElementById("ataque");
const defesa = document.getElementById("defesa");
const div = document.getElementsByTagName("div");
const hp = document.querySelectorAll(".HP");
const atk = document.getElementsByClassName("atk");
const dfs = document.getElementsByClassName("dfs");



// Define Personagens dos Players
for (let i = 0; i < personagens.length; i++) {
    tag[i].addEventListener("markerFound", (event) => {
        hp[0].textContent = "teste";
        if (player1 == 0) {
            player1 = tag[i][0];
            player1hp = tag[i][1];
            player1ap = tag[i][2];
            player1df = tag[i][3];
            player1dft = player1df;
        } else {
            if (player2 == 0 || player1 != i) {
                player2 = tag[i][0];
                player2hp = tag[i][1];
                player2ap = tag[i][2];
                player2df = tag[i][3];
                player2dft = player2df;
            } else {
                if (arena == 0 || player1 != i || player2 != i) {
                    arena = tag[i][0];
                }
            }
        }
    })
    if( arena !== 0 || player1 != 0 || player2 != 0){
        telaround = "ROUND "+round;
    }
    div.textContent = player1+ player1hp+ player1ap+ player1df+ player1dft+ "AAAAAA" + player2+ player2hp+ player2ap+ player2df+ player2dft;
}



// Registra ação de Ataque
ataque.addEventListener("click", (event) => {
    if (round <= 10) {
        if (click % 2 == 0) {
            acaoP1 = true;
            click++;
        } else {
            if (click % 2 === 1) {
                acaoP2 = true;
                click++;
            }
        }
    }
});
// Registra ação de Defesa
defesa.addEventListener("click", (event) => {
    if (round <= 10) {
        if (click % 2 == 0) {
            acaoP1 = false;
            click++;
        } else {
            if (click % 2 === 1) {
                acaoP2 = false;
                click++;
            }
        }
    }
});

// Ativa quando ambos selecionam suas ações
if (acaoP1 !== "0" && acaoP2 !== "0" && round <= 10) {
    // Ambos defenden
    if (acaoP1 = false && acaoP2 == false) {
        acaoP1 = "0";
        acaoP2 = "0";
        round++;
    }
    // Ambos Atacam
    if (acaoP1 = true && acaoP2 == true) {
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
    status = "Empate";
    botao = "Reiniciar";
} else {
    if (player1hp <= 0){
        status = "Vitória Player 2!";
        botao = "Reiniciar";
    }
    if (player2hp <= 0){
        status = "Vitória Player 1!";
        botao = "Reiniciar";
    }
    botao = "Próximo Round";
}

hp[0].textContent = player1hp;
hp[1].textContent = player2hp;
atk[0].textContent = player1ap;
atk[1].textContent = player2ap;
dfs[0].textContent = player1dft;
dfs[1].textContent = player2dft;