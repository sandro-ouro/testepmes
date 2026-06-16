const nbanca = document.querySelector(".banca");
const questiona = document.querySelector(".question");
const btns = document.querySelectorAll('.btn');
const video = document.getElementById('video')
var contadorlocal = localStorage.getItem("fonetica");
if (contadorlocal > 0) {
    var contadorlocal = localStorage.getItem("fonetica");
    var cont = contadorlocal;
} else {
    var cont = 0;
}

console.log(btns)

const questoes = [
   
    {
        banca: `
FUMARC 2013

`,
        texto: `
Há hiato em
 

`,
aula:`
https://www.youtube.com/watch?v=NIe8rsNExp0&t=482s  

`,
        question: [
            {
                text: `
(A)
inteira
 

`, res: ''
            },
            {
                text: `

(B)
saúde

`, res: 'v'
            },
            {
                text: `
(C)
muito
 

`, res: ''
            },
            {
                text: `

 (D)
seu

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
   {
        banca: `
(Fundatec - 2019 )


`,
        texto: `

Há encontro consonantal em 'internet' e em 'vacinação'.
`,
aula:`
https://www.youtube.com/watch?v=NIe8rsNExp0&t=613s

`,
        question: [
            {
                text: `
Certo

 

`, res: ''
            },
            {
                text: `
Errado 
 

`, res: 'v'
            },
            {
                text: ``, res: ''
            },
            {
                text: ``, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
   {
        banca: `
AOCP 2018

`,
        texto: `
Assinale a alternativa correta quanto ao que se afirma a respeito das palavras em destaque em “O Hospital Johns Hopkins conseguiu diminuir o tempo de espera por atendimento ao instituir o primeiro centro de análise preditiva com foco na experiência dos pacientes.”.
 

`,
aula:`
https://www.youtube.com/watch?v=NIe8rsNExp0&t=698s

`,
        question: [
            {
                text: `
(A)
Em “hospital”, há a mesma quantidade de letras e de fonemas.
 

`, res: ''
            },
            {
                text: `
(B)
Em “hospital”, há um encontro vocálico.
 

`, res: ''
            },
            {
                text: `
(C)
Em “diminuir”, há um ditongo.
 

`, res: ''
            },
            {
                text: `
(D)
Em “instituir”, há um hiato.
 

`, res: ''
            },
            {
                text: `

 (E)
Em “primeiro”, há um dígrafo.

`, res: ''
            },
        ],
    },
   {
        banca: `
Fundatec 2019     


`,
        texto: `
Tanto em 'erradicar' quanto em 'raríssimos',há mais letras do que fonemas.  

 

`,
aula:`
https://www.youtube.com/watch?v=Dbm2ceeey6g&t=698s

`,
        question: [
            {
                text: `
Certo  
 

`, res: 'v'
            },
            {
                text: `

 Errado 

`, res: ''
            },
            {
                text: ``, res: ''
            },
            {
                text: ``, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
   {
        banca: `
FUNDATEC 2020

`,
        texto: `

 Assinale a alternativa que apresenta a correlação adequada entre o número de letras e fonemas (nessa ordem) das palavras a seguir.

`,
aula:`
https://www.youtube.com/watch?v=Dbm2ceeey6g&t=793s   
`,
        question: [
            {
                text: `
(A)
Queixa (6 – 6).
 

`, res: ''
            },
            {
                text: `
(B)
Nosso (5 – 5).
 

`, res: ''
            },
            {
                text: `
(C)
Questionar (10 – 9).
 

`, res: ''
            },
            {
                text: `
(D)
Reclamar (8 – 9).
 

`, res: ''
            },
            {
                text: `
(E)
Felicidade (11 – 10).
 

`, res: ''
            },
        ],
    },
   {
        banca: `
FUNDATEC 2020

`,
        texto: `
Assinale a alternativa em que NÃO está correta a indicação do número de fonemas da palavra.
 

`,
aula:`
https://www.youtube.com/watch?v=Dbm2ceeey6g&t=915s   

`,
        question: [
            {
                text: `
(A)
estabelecer = 11 fonemas.
 

`, res: ''
            },
            {
                text: `
(B)
direcionando = 11 fonemas.
 

`, res: ''
            },
            {
                text: `
(C)
equilibrado = 10 fonemas.
 

`, res: ''
            },
            {
                text: `

 (D)
qualidade = 8 fonemas.

`, res: ''
            },
            {
                text: `

 (E)
importante = 8 fonemas.

`, res: ''
            },
        ],
    },
   {
        banca: `
INAZ do Pará - 2014 

`,
        texto: `

 Sob a análise acústica do vocábulo arranhãozinho, temos:

`,
aula:`
https://www.youtube.com/watch?v=Dbm2ceeey6g&t=1102s

`,
        question: [
            {
                text: `

 (A)
dez fonemas;

`, res: ''
            },
            {
                text: `
(B)
onze fonemas;
 

`, res: ''
            },
            {
                text: `
(C)
doze fonemas;
 

`, res: ''
            },
            {
                text: `
(D)
dois dígrafos;
 

`, res: ''
            },
            {
                text: `

 (E)
um hiato

`, res: ''
            },
        ],
    },






]

localStorage.setItem("fonetica", cont);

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
        localStorage.setItem("fonetica", cont);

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
        localStorage.setItem("fonetica", cont);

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
