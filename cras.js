

const nbanca = document.querySelector(".banca");
const questiona = document.querySelector(".question");
const btns = document.querySelectorAll('.btn');
const video = document.getElementById('video')
var contadorlocal = localStorage.getItem("cras");
if (contadorlocal > 0) {
    var contadorlocal = localStorage.getItem("cras");
    var cont = contadorlocal;
} else {
    var cont = 0;
}

console.log(btns)

const questoes = [
   
    {
        banca: `
AOCP 2016

`,
        texto: `
Assinale a alternativa em que o termo em destaque apresenta uma inadequação quanto ao uso ou não do acento grave.
 

`,
aula:`
https://www.youtube.com/watch?v=uGDJj-dKnSw&t=652s

`,
        question: [
            {
                text: `
(A)
“[...] o plano de contingência contra a crise hídrica [...]”.
 

`, res: ''
            },
            {
                text: `

 
(B)
“[...] distribuição de água à população em pontos de apoio [...]”.

`, res: ''
            },
            {
                text: `
(C)
“[...] nós estamos no processo de redução de pressão a noite [...]”.
 

`, res: 'v'
            },
            {
                text: `
(D)
“[...] Caberá à Sabesp [...] a operação de abastecimento em pontos prioritários e a requisição [...]”.
 

`, res: ''
            },
            {
                text: `

 (E)
“[...] o atendimento à demanda de abastecimento de água [...]”.

`, res: ''
            },
        ],
    },
   {
        banca: `
VUNESP 2018

`,
        texto: `
Assinale a alternativa em que o acento indicativo da crase está corretamente empregado, conforme a norma-padrão da língua.
 

`,
aula:`
https://www.youtube.com/watch?v=uGDJj-dKnSw&t=1120s

`,
        question: [
            {
                text: `
(A)
A nova realidade obriga-nos à buscar meios de nos adaptarmos ao mercado.
 

`, res: ''
            },
            {
                text: `
(B)
A qualificação é imprescindível à todos os que pretendem lançar-se no mercado.
 

`, res: ''
            },
            {
                text: `
(C)
A automatização acentua a tendência à uma queda na oferta de vagas de emprego.
 

`, res: ''
            },
            {
                text: `

 (D)
A automatização tem sido uma ameaça constante à oferta de vagas de emprego.

`, res: 'v'
            },
            {
                text: `

 (E)
As novas exigências são extensivas à qualquer profissional em busca de trabalho.

`, res: ''
            },
        ],
    },
   {
        banca: `
AOCP 2019

`,
        texto: `
No excerto “[…] jamais avise a estranhos que você não estará em casa.”, será obrigatório o uso do sinal indicativo da crase, no caso de o termo em destaque ser substituído por
 

`,
aula:`
https://www.youtube.com/watch?v=uGDJj-dKnSw&t=1225s  

`,
        question: [
            {
                text: `
(A)
vizinhos da rua.
 

`, res: ''
            },
            {
                text: `
(B)
vizinhança toda.
 

`, res: 'v'
            },
            {
                text: `

(C)
entregadores.
 

`, res: ''
            },
            {
                text: `
(D)
cobradores.
 

`, res: ''
            },
            {
                text: `

 
(E)
quem quer que seja.

`, res: ''
            },
        ],
    },






]

localStorage.setItem("cras", cont);

nbanca.innerHTML = questoes[cont].banca;
questiona.innerHTML = questoes[cont].texto;
video.href = questoes[cont].aula;

var index = 0;
btns.forEach((item) => {
    item.innerHTML = questoes[cont].question[index].text;
    item.dataset.respostadata = questoes[cont].question[index].res;

    item.addEventListener('click', btnclicado);
    if (questoes[cont].question[index].text === ``) {
        item.classList.add("none")
    }
    index++


});




function proxima() {
    if (cont < questoes.length - 1) {
        cont++;
        localStorage.setItem("cras", cont);

        reset();

        nbanca.innerHTML = questoes[cont].banca;
        questiona.innerHTML = questoes[cont].texto;
        video.href = questoes[cont].aula;

        var index = 0;
        btns.forEach((item) => {
            item.innerHTML = questoes[cont].question[index].text;
            item.dataset.respostadata = questoes[cont].question[index].res;

            item.addEventListener('click', btnclicado);
            if (questoes[cont].question[index].text === ``) {
                item.classList.add("none")
            }
            index++


        });

    }



}
function volta() {
    if (cont > 0) {
        cont--;
        localStorage.setItem("cras", cont);

        reset();
        nbanca.innerHTML = questoes[cont].banca;
        questiona.innerHTML = questoes[cont].texto;
        video.href = questoes[cont].aula;

        var index = 0;
        btns.forEach((item) => {
            item.innerHTML = questoes[cont].question[index].text;
            item.dataset.respostadata = questoes[cont].question[index].res;

            item.addEventListener('click', btnclicado);
            if (questoes[cont].question[index].text === ``) {
                item.classList.add("none")
            }
            index++


        });


    }

    console.log(cont)


}

function btnclicado(e) {
    var btclicado = event.target;

    var idclicado = event.target.id;
    console.log(idclicado)
    if (btclicado.dataset.respostadata == "v") {
        var correto = document.getElementById(idclicado).classList;
        correto.add("correto");

    } else {
        var correto = document.getElementById(idclicado).classList;
        correto.add("incorreto");
    }
    btns.forEach((item) => {
        if (item.dataset.respostadata == "v") {
            item.classList.add("correto");
        }
        item.disabled = true;
    });
}

function reset() {
    nbanca.innerHTML = '';
    questiona.innerHTML = '';
    video.href = '';
    var index = 0;

    btns.forEach((item) => {
        item.innerHTML = '';
        item.dataset.respostadata = '';
        item.classList.remove("correto");
        item.classList.remove("incorreto");
        item.classList.remove("none");
        item.disabled = false;

        index++;
        console.log(index);
        console.log(item);
    });

}


