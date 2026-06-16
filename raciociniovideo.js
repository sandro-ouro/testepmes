const nbanca = document.querySelector(".banca");
const questiona = document.querySelector(".question");
const btns = document.querySelectorAll('.btn');
const video = document.getElementById('video')
var contadorlocal = localStorage.getItem("raciovideo");
if (contadorlocal > 0) {
    var contadorlocal = localStorage.getItem("raciovideo");
    var cont = contadorlocal;
} else {
    var cont = 0;
}

console.log(btns)

const questoes = [
   
       {
        banca: `
IDECAN   2023

`,
        texto: `
Cecília, Luísa e Bruna vão fazer uma viagem e combinam de se encontrar no aeroporto num determinado dia e horário. Considerando as afirmações abaixo, podemos afirmar que Luísa chegou no aeroporto às: <br> <br>

- Cecília chegou às 14h40 <br> 

- Luísa chegou depois de Cecília <br> 


- Bruna chegou às 15h10 <br> 



- Luísa esperou por Bruna o dobro do tempo que Cecília esperou por Luísa   

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=825s  

`,
        question: [
            {
                text: `
(A) 14h45
 

`, res: ''
            },
            {
                text: `

 (B) 15h05

`, res: ''
            },
            {
                text: `
(C) 14h50 
 

`, res: 'v'
            },
            {
                text: `

 (D) 15h

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
FUNDEP 2024

`,
        texto: `
Duas pessoas, Ana e Beto, estão de frente uma para a outra, em pé. Permanecendo de pé, Ana gira 90 graus para a sua direita (sentido horário) e Beto gira 90 graus para a sua esquerda (sentido anti-horário). <br> 
<br> 


Após essa movimentação, como ficou a posição de ambos?

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=1292s   

`,
        question: [
            {
                text: `
(A) Ana olha para as costas de Beto.
 

`, res: ''
            },
            {
                text: `
(B) Beto olha para as costas de Ana.
 

`, res: ''
            },
            {
                text: `
(C) Eles olham para a mesma direção. 
 

`, res: 'v'
            },
            {
                text: `

(D)  Eles voltaram a se olhar frente a frente.  

 

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
Instituto Consulplan  2024

`,
        texto: `

 Para averiguar como está o seu processo de aposentadoria, Roberto foi até uma repartição pública em um determinado dia. Ao chegar no local, os atendimentos ainda não haviam começado e ele está na 9ª posição da fila. Sabe-se que dois profissionais (A e B) atendem os clientes nessa repartição e os tempos de atendimento de cada cliente pelos profissionais A e B são, respectivamente, 2min15s e 4min10s. Se os atendimentos dos profissionais A e B começaram exatamente às 9 horas da manhã nesse dia, em quanto tempo depois Roberto será atendido e por qual profissional?

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=1787s

`,
        question: [
            {
                text: `
(A) 11min15s e profissional A. 
 

`, res: 'v'
            },
            {
                text: `

 (B) 11min15s e profissional B.

`, res: ''
            },
            {
                text: `
(C) 13min30s e profissional A.
 

`, res: ''
            },
            {
                text: `

 (D) 13min30s e profissional B.   


`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
FGV 2024

`,
        texto: `

Um estranho relógio registra uma unidade de tempo a cada ¾  de minuto. Após uma hora e meia, tal relógio marcará

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=2208s     
`,
        question: [
            {
                text: `
(A) 120 unidades. 
 

`, res: 'v'
            },
            {
                text: `
(B) 125 unidades.
 

`, res: ''
            },
            {
                text: `
(C)
140 unidades.

 

`, res: ''
            },
            {
                text: `

 (D) 145 unidades.

`, res: ''
            },
            {
                text: `

(E) 150 unidades.   

 

`, res: ''
            },
        ],
    },
    {
        banca: `
FGV 2023

`,
        texto: `
Há 3 dias, faltavam 8 dias para o meu aniversário. <br> 
<br> 




Se amanhã é domingo, a véspera do meu aniversário cai em uma

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=2598s   

`,
        question: [
            {
                text: `
(A) quarta-feira.  

`, res: 'v'
            },
            {
                text: `

(B) quinta-feira.
 

`, res: ''
            },
            {
                text: `

 (C) sexta-feira.


`, res: ''
            },
            {
                text: `

 (D) sábado.


`, res: ''
            },
            {
                text: `
(E) domingo.

 

`, res: ''
            },
        ],
    },
    {
        banca: `
IDECAN 2023   

`,
        texto: `
Três amigos, Pedro, Rafael e Daniel, respectivamente eles têm 12 anos, 13 anos e 13 anos. Daqui a quantos anos a soma das idades deles será de 182 anos?  
 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=2879s    

`,
        question: [
            {
                text: `
(A) 42

 

`, res: ''
            },
            {
                text: `
(B) 44

 

`, res: ''
            },
            {
                text: `

 (C) 46


`, res: ''
            },
            {
                text: `
(D) 48 
 

`, res: 'v'
            },
            {
                text: `

 (E) 50   

`, res: ''
            },
        ],
    },
    {
        banca: `
Instituto Consulplan  2024  

`,
        texto: `

Cardoso levou o que produziu em sua horta para uma quitanda da cidade em uma quinta-feira, prometendo ao dono do estabelecimento que voltaria com uma nova produção daqui a 11 dias. Qual dia da semana Cardoso levará novamente sua produção?

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=3202s     

`,
        question: [
            {
                text: `
(A) Sábado.

 

`, res: ''
            },
            {
                text: `
(B) Domingo.

 

`, res: ''
            },
            {
                text: `
(C) Terça-feira.

 

`, res: ''
            },
            {
                text: `

(D) Segunda-feira. 
 

`, res: 'v'
            },
            {
                text: ``, res: ''
            },
        ],
    },


    {
        banca: `
FGV   2024


`,
        texto: `

Há 24 anos, a idade do meu filho correspondia a 25% da idade que eu tinha. Hoje, a idade dele corresponde a 50% da que tenho.      <br> <br>


Se nenhum de nós morrer até lá, a idade dele corresponderá a 60% da idade que eu terei daqui a exatos

 

`,
        aula: `
https://www.youtube.com/watch?v=V8lTfu0tTf8&t=1894s

`,
        question: [
            {
                text: `

 (A) 20 anos.


`, res: ''
            },
            {
                text: `
(B) 18 anos.

 

`, res: 'v'
            },
            {
                text: `
(C) 16 anos.

 

`, res: ''
            },
            {
                text: `

 (D) 15 anos.


`, res: ''
            },
            {
                text: `

 (E) 12 anos.


`, res: ''
            },
        ],
    },
    {
        banca: `
        FGV 2024


`,
        texto: `

Gabriel, Hugo e Ledo são atletas e disputam uma série de corridas. Em cada corrida, o vencedor ganha 4 pontos, quem chega em segundo lugar ganha 2 pontos e quem chega em terceiro ganha 1 ponto. Após a terceira corrida, Gabriel acumulou um total de N pontos.   
<br>
<br>

O número de valores diferentes possíveis para N é:    

 

`,
        aula: `
https://www.youtube.com/watch?v=V8lTfu0tTf8&t=2475s

`,
        question: [
            {
                text: `

 (A) 6.


`, res: ''
            },
            {
                text: `
(B) 7.

 

`, res: ''
            },
            {
                text: `
(C) 8.
 

`, res: ''
            },
            {
                text: `
(D) 9. 

 

`, res: 'v'
            },
            {
                text: `
(E) 10.

 

`, res: ''
            },
        ],
    },
    {
        banca: `
FGV 2024


`,
        texto: `
Neuza escreveu duas vezes, em uma folha de papel, um mesmo número inteiro. Marcelo, a seguir, escreveu três vezes um outro número inteiro, na mesma folha de papel. A soma dos 5 números escritos é 120 e um dos números é 22. <br>
<br>


A soma dos algarismos do outro número é

 

`,
        aula: `
https://www.youtube.com/watch?v=V8lTfu0tTf8&t=2766s   

`,
        question: [
            {
                text: `
(A) 6.

 

`, res: ''
            },
            {
                text: `
(B) 7.

 

`, res: ''
            },
            {
                text: `
(C) 8.

 

`, res: ''
            },
            {
                text: `

 (D) 9. 


`, res: 'v'
            },
            {
                text: `

 (E) 10.


`, res: ''
            },
        ],
    },
    {
        banca: `
 FGV 2024   


`,
        texto: `

O inteiro positivo N é o menor número tal que dividido por 13 deixa resto 12 e dividido por 11 deixa resto 10. <br>
<br>


A soma dos algarismos de N é

 

`,
        aula: `
https://www.youtube.com/watch?v=V8lTfu0tTf8&t=2947s    

`,
        question: [
            {
                text: `
(A) 6.

 

`, res: ''
            },
            {
                text: `
(B) 7. 

 

`, res: 'v'
            },
            {
                text: `

 (C) 8.


`, res: ''
            },
            {
                text: `

 (D) 9.


`, res: ''
            },
            {
                text: `

 (E) 10.


`, res: ''
            },
        ],
    },
    {
        banca: `
IBGP

`,
        texto: `

 Uma pessoa está parada no centro de uma grande praça. Ela, então, dá um passo no sentido Norte. Em seguida, dá 2 passos no sentido Leste. Depois, 3 passos no sentido Sul e, finalmente, 3 passos no sentido Oeste.

<br>
<br>


Se todos os passos têm o mesmo tamanho, a distância entre o ponto de partida e o ponto de chegada        


`,
        aula: `
https://www.youtube.com/watch?v=V8lTfu0tTf8&t=3177s

`,
        question: [
            {
                text: `

 (A) é menor do que 1 passo.


`, res: ''
            },
            {
                text: `

 (B) está entre 1 e 2 passos.


`, res: ''
            },
            {
                text: `

 (C) está entre 2 e 3 passos. 


`, res: 'v'
            },
            {
                text: `

 (D) está entre 3 e 4 passos.


`, res: ''
            },
            {
                text: `

 (E) é maior do que 4 passos.


`, res: ''
            },
        ],
    },
    {
        banca: `
FGV 2024  


`,
        texto: `

 A figura abaixo foi feita reunindo pequenos quadrados todos iguais. <br>
<br>

IMAGEM AKI
<br>
<br>


O perímetro da figura é de 120cm.

<br>
<br>


A área da figura em cm2 é


`,
        aula: `
https://www.youtube.com/watch?v=V8lTfu0tTf8&t=3525s     

`,
        question: [
            {
                text: `

 (A) 288.


`, res: ''
            },
            {
                text: `
(B) 324. 

 

`, res: 'v'
            },
            {
                text: `

 (C) 342.


`, res: ''
            },
            {
                text: `
(D) 360.

 

`, res: ''
            },
            {
                text: `

 (E) 378.


`, res: ''
            },
        ],
    },

    {
        banca: `
IBFC 2023


`,
        texto: `

 Sejam as proposições lógicas simples:

<br>

p: Eduarda gosta de voleibol.
<br>

q: Felipe é técnico de futebol.
<br> <br>



A proposição lógica composta ~𝐩 ↔ 𝐪 corresponde a:


`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=466s       

`,
        question: [
            {
                text: `

 (A) Se Eduarda gosta de voleibol, então Felipe é técnico de futebol


`, res: ''
            },
            {
                text: `

 (B) Eduarda gosta de voleibol e Felipe é técnico de futebol


`, res: ''
            },
            {
                text: `
(C) Eduarda não gosta de voleibol se, e somente se, Felipe é técnico de futebol  
 

`, res: 'v'
            },
            {
                text: `
(D) Eduarda não gosta de voleibol ou Felipe é técnico de futebol    

 

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
IBFC 2023


`,
        texto: `
Assinale a alternativa que representa uma equivalência da proposição lógica “Se Ana trabalhou, então foi remunerada pelos seus serviços prestados”.
 

`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=572s   

`,
        question: [
            {
                text: `

 (A) Ana trabalhou ou não foi remunerada pelos seus serviços prestados  


`, res: ''
            },
            {
                text: `

 (B) Ana não trabalhou ou não foi remunerada pelos seus serviços prestados   


`, res: ''
            },
            {
                text: `

 (C) Ana não trabalhou e não foi remunerada pelos seus serviços prestados


`, res: ''
            },
            {
                text: `

 (D) Ana não trabalhou ou foi remunerada pelos seus serviços prestados 

`, res: 'v'
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
IBFC 2023 


`,
        texto: `
Uma frase que representa uma negação da proposição lógica “João dançará ou irá tirar fotos com os amigos” é:    
 

`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=740s

`,
        question: [
            {
                text: `

 (A) João não dançará e não irá tirar fotos com os amigos 

`, res: 'v'
            },
            {
                text: `

 (B) João dançará ou não irá tirar fotos com os amigos


`, res: ''
            },
            {
                text: `

 (C) João não dançará ou não irá tirar fotos com os amigos


`, res: ''
            },
            {
                text: `

 (D) João não dançará e irá tirar fotos com os amigos


`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
FUNDATEC 2022


`,
        texto: `

 Sabe-se que Ana gosta de limão, então Cristina comprou uma blusa branca. Se Cristina comprou uma blusa branca, Breno foi ao parque. Considerando que Breno não foi ao parque, pode-se afirmar que:  


`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=839s

`,
        question: [
            {
                text: `

 (A) Ana não comprou uma blusa branca.


`, res: ''
            },
            {
                text: `

 (B) Ana não gosta de limão. 

`, res: 'v'
            },
            {
                text: `
(C) Breno não gosta de limão.

 

`, res: ''
            },
            {
                text: `
(D) Ana não foi ao parque.   

 

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
FUNDATEC 2022   


`,
        texto: `

 Considerando que o conjunto A é formado apenas por consoantes do alfabeto brasileiro e que o Conjunto B é formado pelas 6 primeiras letras do alfabeto brasileiro, pode-se afirmar que:


`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=1040s

`,
        question: [
            {
                text: `
(A) A letra “c” está contida em B, mas não está contida em A.

 

`, res: ''
            },
            {
                text: `

 (B) Os conjuntos A e B contêm a letra “a”.


`, res: ''
            },
            {
                text: `
(C) O conjunto B não contém a letra “p”, que está contida no conjunto A. 
 

`, res: 'v'
            },
            {
                text: `
(D) O conjunto B está contido no conjunto A.

 

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
SELECON   2022


`,
        texto: `
Considerando-se a proposição: “Se Gabriel não anda em campo ou Bruno corre sem a bola, então Everton faz o lançamento”, uma proposição logicamente equivalente a essa é a seguinte:   
 

`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=1387s   

`,
        question: [
            {
                text: `
(A) Se Everton faz o lançamento, então Gabriel não anda em campo ou Bruno corre sem a bola.    

 

`, res: ''
            },
            {
                text: `
(B) Se Everton não faz o lançamento, então Gabriel anda em campo ou Bruno não corre sem a bola.  

 

`, res: ''
            },
            {
                text: `
(C) Se Everton faz o lançamento, então Gabriel não anda em campo e Bruno corre sem a bola.   

 

`, res: ''
            },
            {
                text: `
(D) Se Everton não faz o lançamento, então Gabriel anda em campo e Bruno não corre sem a bola. 

 

`, res: 'v'
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
FGV 2022


`,
        texto: `

Sobre uma reta, a partir de um ponto inicial, uma pessoa faz a seguinte sequência de movimentos: 1 passo para frente, 2 para trás, 3 para frente, 4 para trás, e assim por diante. O último movimento dessa pessoa foi de 29 passos para frente.  
<br><br>
A distância em passos que essa pessoa está do ponto inicial é

 

`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=1595s

`,
        question: [
            {
                text: `
(A)17.

 

`, res: ''
            },
            {
                text: `
(B)14.

 

`, res: ''
            },
            {
                text: `
(C)16.

 

`, res: ''
            },
            {
                text: `
(D)13.

 

`, res: ''
            },
            {
                text: `
(E)15. 

 

`, res: 'v'
            },
        ],
    },
    {
        banca: `
AOCP 2025


`,
        texto: `
Um cadete foi incumbido de elaborar uma projeção de ocorrências com base em dados históricos de determinada região com alto índice de criminalidade. Após a análise de um gráfico, foi exibido o total de ocorrências registradas nos primeiros quatro meses do ano: em janeiro, foram registradas 20 ocorrências; em fevereiro, 28 ocorrências; em março, 36 ocorrências; em abril, 44 ocorrências. O comportamento analisado indica um crescimento aritmético linear de 8 ocorrências por mês. No entanto, a inteligência da corporação alerta que, para os três meses seguintes (maio, junho e julho), deve-se aplicar um ajuste de 25% de acréscimo sobre o valor estimado de cada mês, devido a eventos sazonais e ao aumento da circulação urbana. Com base nessas projeções ajustadas, qual será a média aritmética dos valores corrigidos para os meses de maio, junho e julho?

 

`,
        aula: `
 https://www.youtube.com/watch?v=zTc0nLlJFB0&t=2138s

`,
        question: [
            {
                text: `
(A)76.

 

`, res: ''
            },
            {
                text: `
(B)75. 

 

`, res: 'v'
            },
            {
                text: `

 (C)74.


`, res: ''
            },
            {
                text: `

 (D)73.


`, res: ''
            },
            {
                text: `
(E)72.

 

`, res: ''
            },
        ],
    },
    {
        banca: `
FUNDATEC

`,
        texto: `
Quantos anagramas são possíveis formar com as palavras “AGENTE” e “CONCURSO”, respectivamente?

 

`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=2331s   

`,
        question: [
            {
                text: `

 (A)10080 e 360 anagramas.


`, res: ''
            },
            {
                text: `

 (B)360 e 10080 anagramas. 


`, res: 'v'
            },
            {
                text: `
(C)720 e 40320 anagramas.

 

`, res: ''
            },
            {
                text: `

 (D)40320 e 720 anagramas.


`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
IBGP     2021

`,
        texto: `

 A negação da proposição “Um adolescente vai a um centro socioeducativo se, e somente se, for infrator” é:

`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=2572s     

`,
        question: [
            {
                text: `
(A)Um adolescente não vai a um centro socioeducativo se e somente se não for infrator.

 

`, res: ''
            },
            {
                text: `
(B)Se um adolescente é infrator então vai a um centro socioeducativo.

 

`, res: ''
            },
            {
                text: `

 (C)Ou um adolescente vai a um centro socioeducativo ou é um infrator. 


`, res: 'v'
            },
            {
                text: `
(D)Um adolescente vai a um centro socioeducativo e não é infrator.

 

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
IBGP

`,
        texto: `
A SEJUSP realizou um levantamento para verificação de quais de dois aspectos sociais mais impactam na vida dos adolescentes que estão em centros socioeducativos: falta de incentivo à educação ou pais ausentes. Foram entrevistados 150 internos e verificou-se que 70% dos entrevistados não tiveram incentivo à educação, 62% tiveram os pais ausentes em sua criação e 22% dos internos tiveram outros aspectos, que não os dois citados.       
<br><br>
O número de internos que tiveram impactos tanto em relação à falta de incentivo à educação quanto em relação a pais ausentes na criação foi de:

 

`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=2678s

`,
        question: [
            {
                text: `

 (A)48. 


`, res: ''
            },
            {
                text: `
(B)81. 

 

`, res: 'v'
            },
            {
                text: `
(C)33.

 

`, res: ''
            },
            {
                text: `
(D)85.

 

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
AOCP 2024


`,
        texto: `
Reconhecidamente, o trabalho dos cães como apoio às operações policiais tem se mostrado bastante valioso, principalmente quando se trata da utilização de cães farejadores na apreensão de entorpecentes. Um canil, devidamente ajustado à legislação vigente, trata apaixonadamente de cachorros (machos) e cadelas (fêmeas) que, eventualmente, poderão prestar serviço de apoio à Polícia Militar de Pernambuco. Todos os cães têm uma ficha, em um arquivo, em que são catalogadas suas informações mais importantes. Sabe-se que, se uma dessas fichas for sorteada ao acaso, há 20% de chances de o cão ser da raça Pastor Belga. A probabilidade de se escolher uma ficha e ser de uma cadela é de 30%. Se forem separadas apenas as fichas das cadelas, 40% destas serão da raça Pastor Belga. Dessa forma, se uma ficha do arquivo for escolhida ao acaso,
 

`,
        aula: `
https://www.youtube.com/watch?v=zTc0nLlJFB0&t=2917s  

`,
        question: [
            {
                text: `

 (A) a probabilidade de ser uma cadela da raça Pastor Belga é inferior a 10%.  


`, res: ''
            },
            {
                text: `

 (B) será possível verificar que, no total, entre cachorros e cadelas, o criador trata de 75 cães.


`, res: ''
            },
            {
                text: `

 (C) a probabilidade de ser um cachorro da raça Pastor Belga é superior a 10%.


`, res: ''
            },
            {
                text: `

 (D) a probabilidade de ser um cachorro que não é da raça Pastor Belga é superior a 60%. 


`, res: 'v'
            },
            {
                text: `

 (E) será possível verificar que há mais cachorros que são da raça Pastor Belga do que cadelas que não são dessa raça.   


`, res: ''
            },
        ],
    },

    {
        banca: `
IDECAN   2023

`,
        texto: `
Cecília, Luísa e Bruna vão fazer uma viagem e combinam de se encontrar no aeroporto num determinado dia e horário. Considerando as afirmações abaixo, podemos afirmar que Luísa chegou no aeroporto às: <br> <br>

- Cecília chegou às 14h40 <br> 

- Luísa chegou depois de Cecília <br> 


- Bruna chegou às 15h10 <br> 



- Luísa esperou por Bruna o dobro do tempo que Cecília esperou por Luísa   

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=825s  

`,
        question: [
            {
                text: `
(A) 14h45
 

`, res: ''
            },
            {
                text: `

 (B) 15h05

`, res: ''
            },
            {
                text: `
(C) 14h50 
 

`, res: 'v'
            },
            {
                text: `

 (D) 15h

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
FUNDEP 2024

`,
        texto: `
Duas pessoas, Ana e Beto, estão de frente uma para a outra, em pé. Permanecendo de pé, Ana gira 90 graus para a sua direita (sentido horário) e Beto gira 90 graus para a sua esquerda (sentido anti-horário). <br> 
<br> 


Após essa movimentação, como ficou a posição de ambos?

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=1292s   

`,
        question: [
            {
                text: `
(A) Ana olha para as costas de Beto.
 

`, res: ''
            },
            {
                text: `
(B) Beto olha para as costas de Ana.
 

`, res: ''
            },
            {
                text: `
(C) Eles olham para a mesma direção. 
 

`, res: 'v'
            },
            {
                text: `

(D)  Eles voltaram a se olhar frente a frente.  

 

`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
Instituto Consulplan  2024

`,
        texto: `

 Para averiguar como está o seu processo de aposentadoria, Roberto foi até uma repartição pública em um determinado dia. Ao chegar no local, os atendimentos ainda não haviam começado e ele está na 9ª posição da fila. Sabe-se que dois profissionais (A e B) atendem os clientes nessa repartição e os tempos de atendimento de cada cliente pelos profissionais A e B são, respectivamente, 2min15s e 4min10s. Se os atendimentos dos profissionais A e B começaram exatamente às 9 horas da manhã nesse dia, em quanto tempo depois Roberto será atendido e por qual profissional?

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=1787s

`,
        question: [
            {
                text: `
(A) 11min15s e profissional A. 
 

`, res: 'v'
            },
            {
                text: `

 (B) 11min15s e profissional B.

`, res: ''
            },
            {
                text: `
(C) 13min30s e profissional A.
 

`, res: ''
            },
            {
                text: `

 (D) 13min30s e profissional B.   


`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
FGV 2024

`,
        texto: `

Um estranho relógio registra uma unidade de tempo a cada ¾  de minuto. Após uma hora e meia, tal relógio marcará

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=2208s     
`,
        question: [
            {
                text: `
(A) 120 unidades. 
 

`, res: 'v'
            },
            {
                text: `
(B) 125 unidades.
 

`, res: ''
            },
            {
                text: `
(C)
140 unidades.

 

`, res: ''
            },
            {
                text: `

 (D) 145 unidades.

`, res: ''
            },
            {
                text: `

(E) 150 unidades.   

 

`, res: ''
            },
        ],
    },
    {
        banca: `
FGV 2023

`,
        texto: `
Há 3 dias, faltavam 8 dias para o meu aniversário. <br> 
<br> 




Se amanhã é domingo, a véspera do meu aniversário cai em uma

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=2598s   

`,
        question: [
            {
                text: `
(A) quarta-feira.  

`, res: 'v'
            },
            {
                text: `

(B) quinta-feira.
 

`, res: ''
            },
            {
                text: `

 (C) sexta-feira.


`, res: ''
            },
            {
                text: `

 (D) sábado.


`, res: ''
            },
            {
                text: `
(E) domingo.

 

`, res: ''
            },
        ],
    },
    {
        banca: `
IDECAN 2023   

`,
        texto: `
Três amigos, Pedro, Rafael e Daniel, respectivamente eles têm 12 anos, 13 anos e 13 anos. Daqui a quantos anos a soma das idades deles será de 182 anos?  
 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=2879s    

`,
        question: [
            {
                text: `
(A) 42

 

`, res: ''
            },
            {
                text: `
(B) 44

 

`, res: ''
            },
            {
                text: `

 (C) 46


`, res: ''
            },
            {
                text: `
(D) 48 
 

`, res: 'v'
            },
            {
                text: `

 (E) 50   

`, res: ''
            },
        ],
    },
    {
        banca: `
Instituto Consulplan  2024  

`,
        texto: `

Cardoso levou o que produziu em sua horta para uma quitanda da cidade em uma quinta-feira, prometendo ao dono do estabelecimento que voltaria com uma nova produção daqui a 11 dias. Qual dia da semana Cardoso levará novamente sua produção?

 

`,
        aula: `  
https://www.youtube.com/watch?v=zAw6CFu2raQ&t=3202s     

`,
        question: [
            {
                text: `
(A) Sábado.

 

`, res: ''
            },
            {
                text: `
(B) Domingo.

 

`, res: ''
            },
            {
                text: `
(C) Terça-feira.

 

`, res: ''
            },
            {
                text: `

(D) Segunda-feira. 
 

`, res: 'v'
            },
            {
                text: ``, res: ''
            },
        ],
    },





]

localStorage.setItem("raciovideo", cont);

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
        localStorage.setItem("raciovideo", cont);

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
        localStorage.setItem("raciovideo", cont);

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
