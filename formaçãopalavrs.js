const nbanca = document.querySelector(".banca");
const questiona = document.querySelector(".question");
const btns = document.querySelectorAll('.btn');
const video = document.getElementById('video')
var contadorlocal = localStorage.getItem("formacaopalavras");
if (contadorlocal > 0) {
    var contadorlocal = localStorage.getItem("formacaopalavras");
    var cont = contadorlocal;
} else {
    var cont = 0;
}

console.log(btns)

const questoes = [
   
    {
        banca: `
Instituto Consulplan 2025

`,
        texto: `
O processo de formação de “poderoso” (8º§) só NÃO é o mesmo de:

 

`,
aula:`
https://www.youtube.com/watch?v=ss8FQD1_GaM&t=642s   
`,
        question: [
            {
                text: `
(A)
“embora” (3º§)
 

`, res: 'v'
            },
            {
                text: `
(B)
“burrice” (14º§)
 

`, res: ''
            },
            {
                text: `
(C)
“sutilezas” (10º§)
 

`, res: ''
            },
            {
                text: `

 (D)
“literalmente” (5º§)

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
   {
        banca: `
Instituto Consulplan 2025

`,
        texto: `

 Assinale a alternativa cuja composição da palavra é por justaposição como em “teleatendimento” (7º§).


`,
aula:`
https://www.youtube.com/watch?v=ss8FQD1_GaM&t=923s

`,
        question: [
            {
                text: `
(A)
Planalto.
 

`, res: ''
            },
            {
                text: `
(B)
Jornalista.
 

`, res: ''
            },
            {
                text: `
(C)
Automóvel.
 

`, res: ''
            },
            {
                text: `
(D)
Passatempo.
 

`, res: 'v'
            },
            {
                text: ``, res: ''
            },
        ],
    },
   {
        banca: `
JVL Concursos 2024

`,
        texto: `
Na formação e estruturação de palavras da Língua Portuguesa, essas podem apresentar radicais e afixos, como se observa no seguinte grupo:
 

`,
aula:`
https://www.youtube.com/watch?v=ss8FQD1_GaM&t=2310s
`,
        question: [
            {
                text: `

 (A)
preservação – vida.

`, res: ''
            },
            {
                text: `
(B)
eventos – gases.
 

`, res: ''
            },
            {
                text: `
(C)
global – aquecimento.
 

`, res: 'v'
            },
            {
                text: `
(D)
água – clima.
 

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
   {
        banca: `
Instituto Consulplan  2025

`,
        texto: `
Analise estes enunciados. <br><br>


I. “[...] dei uma trelinha para compensar o tempo [...]” (2º§) <br>

II. “Ele preferiu matar o assunto rapidinho,” (4º§)<br>

III. “Que se dedique um pouquinho [...]” (7º§)
<br>
<br>

A presença do sufixo -inh(o/a), nos termos destacados, tem a finalidade de indicar:
 

`,
aula:`
https://www.youtube.com/watch?v=ss8FQD1_GaM&t=2701s

`,
        question: [
            {
                text: `
(A)
Tamanho.
 

`, res: ''
            },
            {
                text: `

 (B)
Afetividade.

`, res: ''
            },
            {
                text: `
(C)
Intensidade.
 

`, res: ''
            },
            {
                text: `

 (D)
Depreciação.

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
   {
        banca: `
Instituto Consulplan 2025

`,
        texto: `
Releia: “É fácil perceber isso no caso dos neologismos, que, quando úteis ou funcionais, passam a integrar a língua [...]” (8º§). Pode ser considerado neologismo, com as características descritas anteriormente, o termo
 

`,
aula:`
https://www.youtube.com/watch?v=ss8FQD1_GaM&t=2975s

`,
        question: [
            {
                text: `

 (A)
“deficiente”.

`, res: ''
            },
            {
                text: `
(B)
“machismo”.
 

`, res: ''
            },
            {
                text: `
(C)
“homofobia”.
 

`, res: 'v'
            },
            {
                text: `
(D)
“preconceito”.
 

`, res: ''
            },
            {
                text: `
(E)
“historiadora”.
 

`, res: ''
            },
        ],
    },
   {
        banca: `
Instituto Consulplan 2025

`,
        texto: `
Assinale a alternativa em que o significado do prefixo destacado foi INCORRETAMENTE indicado.
 

`,
aula:`
https://www.youtube.com/watch?v=ss8FQD1_GaM&t=3412s   
`,
        question: [
            {
                text: `
(A)
“impessoal” (12º§) im- = ausência.
 

`, res: ''
            },
            {
                text: `
(B)
“desconexão” (5º§) des- = separação.
 

`, res: ''
            },
            {
                text: `

 (C)
“transparente” (9º§) trans- = através de.

`, res: ''
            },
            {
                text: `

 (D)
“submeteu” (8º§) sub- = posição superior.

`, res: 'v'
            },
            {
                text: ``, res: ''
            },
        ],
    },





]

localStorage.setItem("formacaopalavras", cont);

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
        localStorage.setItem("formacaopalavras", cont);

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
        localStorage.setItem("formacaopalavras", cont);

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
