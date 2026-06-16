const nbanca = document.querySelector(".banca");
const questiona = document.querySelector(".question");
const btns = document.querySelectorAll('.btn');

var contadorlocal=localStorage.getItem("raciocinioques");
if(contadorlocal>0){
var contadorlocal=localStorage.getItem("raciocinioques");
var cont=contadorlocal;
}else{
var cont = 0;
}




console.log(btns)

const questoes = [

    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Assinale a alternativa em que apresenta uma proposição.
`,
        question: [
            {
                text: `
(A) A Técnica Policial Militar é assunto de qual disciplina?
`, res: ' '
            },
            {
                text: `
(B) Avise ao policial P1 da companhia para me entregar a escala até às 17h!
`, res: ''
            },
            {
                text: `
(C) Direita, volver
`, res: ''
            },
            {
                text: `
(D) Uma unidade da polícia militar é o Batalhão de Choque.
`, res: 'v'
            },
            {
                text: `
(E) O policial P4 da companhia.
`, res: ''
            },
        ],
    },





    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Assinale a alternativa com a correta correspondência entre a sentença e sua classificação entre aberta e
fechada.
`,
        question: [
            {
                text: `
(A) x + y = 2022 – Sentença Fechada
`, res: ' '
            },
            {
                text: `
(B) Alguém conseguiu as férias em junho – Sentença Aberta
`, res: 'v'
            },
            {
                text: `
(C) Que criança inteligente – Sentença Fechada
`, res: ''
            },
            {
                text: `
(D) Ela foi a melhor dançarina da dança dos famosos - Sentença Fechada
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },


    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Para que a sentença “_________ ganhou um campeonato de Futebol” represente uma sentença fechada, a
lacuna deve ser preenchida corretamente com:
`,
        question: [
            {
                text: `
(A) “Algum time”
`, res: ' '
            },
            {
                text: `
(B) “A África do Sul”
`, res: 'v'
            },
            {
                text: `
(C) “Alguém daquela escola”
`, res: ''
            },
            {
                text: `
(D) “Um atleta profissional”
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },



    {
        banca: `
(IDECAN - 2022)

`,
        texto: `
A respeito da proposição “Alcebíades gosta de praticar Crossfit e Hermanotel treina Jiu Jitsu e estuda história contemporânea”, é correto afirmar que:
`,
        question: [
            {
                text: `
(A) Não é possível observar proposições simples nesta proposição.
`, res: ' '
            },
            {
                text: `
(B) A proposição é formada por três proposições compostas.
`, res: ''
            },
            {
                text: `
(C) A proposição é formada por quatro proposições simples.
`, res: ''
            },
            {
                text: `
(D) A proposição é formada por três proposições simples.
`, res: 'v'
            },
            { text: ``, res: '' },
        ],
    },



    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Assinale a alternativa que apresenta uma sentença com as características de uma proposição.
`,
        question: [
            {
                text: `
(A) Recruta, marche!
`, res: ' '
            },
            {
                text: `
(B) Não diga jamais que não consegue!
`, res: ''
            },
            {
                text: `
(C) Recruta 21.345 Silva é um bom atirador.
`, res: 'v'
            },
            {
                text: `
(D) Nossa, que absurdo.
`, res: ''
            },
            {
                text: `
(E) A guarda do quartel.
`, res: ''
            },
        ],
    },


    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Considere as seguintes sentenças: <br> <br>
I.Alguém em perigo? <br> <br>
II.Socorro! <br> <br>
III.Todo bombeiro é mortal. <br> <br>
Analisando as sentenças acima, é correto afirmar que:
`,
        question: [
            {
                text: `
(A) Apenas I é proposição.
`, res: ' '
            },
            {
                text: `
(B) Apenas II é proposição.
`, res: ''
            },
            {
                text: `
(C) Apenas III é proposição.
`, res: 'v'
            },
            {
                text: `
(D) Apenas I e II são proposições.
`, res: ''
            },
            {
                text: `
(E) Apenas II e III são proposições.
`, res: ''
            },
        ],
    },


    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Assinale a alterativa em que apresenta uma proposição.
`,
        question: [
            {
                text: `
(A) Chamem os bombeiros!
`, res: ' '
            },
            {
                text: `
(B) Todo bombeiro recebe treinamento para resgate no mar?
`, res: ''
            },
            {
                text: `
(C) Além do treinamento para incêndio, os bombeiros também recebem treinamento para resgate.
`, res: 'v'
            },
            {
                text: `
(D) Apaguem aquele foco de incêndio.
`, res: ''
            },
            {
                text: `
(E) Todos os carros dos bombeiros são vermelhos?
`, res: ''
            },
        ],
    },



    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Considere as seguintes sentenças: <br> <br>
I. 9 ≠ 6 <br>
II. 0 ∈ Z <br>
III. 5x − 2 = 7<br> <br>
Analisando as sentenças acima, é correto afirmar que:
`,
        question: [
            {
                text: `
(A) Apenas I é proposição.
`, res: ' '
            },
            {
                text: `
(B) Apenas II é proposição.
`, res: ''
            },
            {
                text: `
(C) Apenas III é proposição.
`, res: ''
            },
            {
                text: `
(D) Apenas I e II são proposições.
`, res: 'v'
            },
            {
                text: `
(E) Apenas II e III são proposições.
`, res: ''
            },
        ],
    },



    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Assinale a alternativa que apresenta uma sentença fechada.
`,
        question: [
            {
                text: `
(A)   x²
 – 17 = 11.
`, res: ' '
            },
            {
                text: `
(B) O quádruplo de 32.
`, res: ''
            },
            {
                text: `
(C) Ele é o melhor advogado do país.
`, res: ''
            },
            {
                text: `
(D) 13 é um número primo.
`, res: 'v'
            },
            {
                text: `
(E) Uma pessoa pensou em um número.
`, res: ''
            },
        ],
    },



    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Considere as seguintes sentenças: <br> <br>
•p: Cachorros podem voar. <br>
•q: Thiago é inteligente. <br> <br>
É correto afirmar que a sentença ~p ∨ ~q é:
`,
        question: [
            {
                text: `
(A) Cachorros não podem voar.
`, res: ' '
            },
            {
                text: `
(B) Thiago não é inteligente.
`, res: ''
            },
            {
                text: `
(C) Cachorros podem voar e Thiago é inteligente.
`, res: ''
            },
            {
                text: `
(D) Cachorros não podem voar ou Thiago não é inteligente.
`, res: 'v'
            },
            {
                text: `
(E) Cachorros podem voar ou Thiago é inteligente.
`, res: ''
            },
        ],
    },



    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
A proposição composta: “Os índices de compra de carro aumentaram e se a cotação do dólar diminuir, então
o comércio exterior será abalado”, pode ser apresentada como:
`,
        question: [
            {
                text: `
(A) p ∧ (q → r)
`, res: 'v'
            },
            {
                text: `
(B) p ∨ (q → r)
`, res: ''
            },
            {
                text: `
(C) p ∧ (q ↔ r)
`, res: ''
            },
            {
                text: `
(D) (p ∧ q) → r
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },



    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
A partir da proposição composta “Se alguns dinossauros eram vegetarianos e todas as onças são carnívoras, então os animais vivem em relação harmônica desde os primórdios ou a natureza exerce a função desse
equilíbrio da fauna” é possível inferir as proposições simples: <br> <br>
a: alguns dinossauros eram vegetarianos;  <br>
 b: todas as onças são carnívoras; <br>
c: os animais vivem em relação harmônica desde os primórdios; <br>
d: a natureza exerce a função desse equilíbrio da fauna. <br> <br>
A partir disso, assinale a alternativa que apresenta a simbologia correta com os conectivos unindo as proposições p, q, r e s. <falta adicionar os espaco>
`,
        question: [
            {
                text: `
(A) (a ∧ b) → (c ∨ d).
`, res: 'v'
            },
            {
                text: `
(B) (a ∧ b) ↔ (c ∨ d).
`, res: ''
            },
            {
                text: `
(C) (a ∨ b) → (c ∧ d).
`, res: ''
            },
            {
                text: `
(D) (a ∨ b) ∨ (c ∨ d).
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },



    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
A proposição a ↔ (b ∧ c) pode ser exemplificada com:
`,
        question: [
            {
                text: `
(A) A educação escolar será um berço de investigação se, e somente se, for estudada como um objeto de
pesquisa e trabalhada nos programas de pós-graduação das universidades.
`, res: 'v'
            },
            {
                text: `
(B) Se os processos investigativos conduzirem a educação, então as ações escolares serão orientadas
pelos referenciais teóricos de significativo aprofundamento e análise.
`, res: ''
            },
            {
                text: `
(C) Se, ou a educação transformar o mundo atual ou as concepções contemporâneas moldarem o ato de
educar, então o ser humano pode sonhar e ter esperança em um mundo melhor.
`, res: ''
            },
            {
                text: `
(D) A educação escolar é norteada por diversos princípios administrativos.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },



    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
A partir da proposição composta: “O sargento de dia deve reunir todos os recrutas logo depois do toque de
alvorada e se o oficial de dia determinar uma vistoria nos alojamentos, então todos os que estiverem de serviço
devem acompanhá-lo”. <br> <br>
Assinale a alternativa com a correta simbologia por meio de conectivos lógicos.
`,
        question: [
            {
                text: `
(A) a ∨ (b → c)
`, res: ' '
            },
            {
                text: `
(B) a ∧ (b → c)
`, res: 'v'
            },
            {
                text: `
(C) a → (b ∧ c)
`, res: ''
            },
            {
                text: `
(D) a ∧ (b ↔ c)
`, res: ''
            },
            {
                text: `
(E) a ↔ (b ↔ c)
`, res: ''
            },
        ],
    },



    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Qual das alternativas apresenta a representação simbólica da proposição: “Se eu sou professor, então preparo minhas aulas e avalio meus alunos”.
`,
        question: [
            {
                text: `
(A) r → (s ∧ t)
`, res: 'v'
            },
            {
                text: `
(B) r → (s → t)
`, res: ''
            },
            {
                text: `
(C) r ↔ (s ∧ t)
`, res: ''
            },
            {
                text: `
(D) r → (s v t)
`, res: ''
            },
            {
                text: `
(E) r → (t v s)
`, res: ''
            },
        ],
    },




    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Considere as seguintes proposições: <br> <br>
p: 5! é igual a 120. <br>
q: ⅓ equivale a 30%. <br> <br>
Diante dos valores lógicos de ambas proposições, pode-se afirmar que:
`,
        question: [
            {
                text: `
(A) Ou 5! é igual a 120 ou ⅓ não equivale a 30%.
`, res: ' '
            },
            {
                text: `
(B) 5! é igual a 120 se e somente se ⅓ equivale a 30%.
`, res: ''
            },
            {
                text: `
(C) “Se 5! é igual a 120 então ⅓ equivale a 30%”, ou “5! é igual a 120 e ⅓ equivale a 30%”.
`, res: ''
            },
            {
                text: `
(D) “5! é igual a 120 ou ⅓ equivale a 30%”, e “se 5! é igual a 120 então ⅓ equivale a 30%”.
`, res: ''
            },
            {
                text: `
(E) Se “5! é igual a 120 e ⅓ equivale a 30%”, então “ ⅓ não equivale a 30% ou 5! não é igual a 120”.
`, res: 'v'
            },
        ],
    },



  
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Qual o número de linhas da tabela-verdade elaborada a partir da proposição composta “Se um subtenente
está de Licença para Tratamento de Saúde (LTS), então o médico da Junta Médica de Saúde (JMS) deve legitimar o estado de saúde do referido policial militar e a unidade militar deve ser informada do atestado ou o oficial
subalterno já deve ser retirado da escala de serviço”.
`,
        question: [
            {
                text: `
(A) 4
`, res: ' '
            },
            {
                text: `
(B) 16
`, res: 'v'
            },
            {
                text: `
(C) 64
`, res: ''
            },
            {
                text: `
(D) 512
`, res: ''
            },
            {
                text: `
(E) 700
`, res: ''
            },
        ],
    },

    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Qual operador lógico completa a lacuna abaixo de modo que as expressões “p ▢ ~ (p ∧ q)” e “(p ∧ q) → (p
↔ q)” possuam o mesmo valor lógico?
`,
        question: [
            {
                text: `
(A) ∧
`, res: ' '
            },
            {
                text: `
(B) ∨
`, res: 'v'
            },
            {
                text: `
(C) ↔
`, res: ''
            },
            {
                text: `
(D) →
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Qual a quantidade de linhas da tabela-verdade elaborada a partir da proposição: “Se as políticas públicas
de formação de professores fossem priorizadas e os recursos logísticos de estruturas das escolas ampliados,
então a equipe técnica administrativa da secretaria teria condições de criar estratégias assertivas de gestão e
os docentes teriam formações continuadas regularmente”?
`,
        question: [
            {
                text: `
(A) 4
`, res: ' '
            },
            {
                text: `
(B) 8
`, res: ''
            },
            {
                text: `
(C) 16
`, res: 'v'
            },
            {
                text: `
(D) 32
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Se a proposição composta “p ∨ (r → s)” possui o valor lógico F, então é correto afirmar que:
`,
        question: [
            {
                text: `
(A) O valor lógico da proposição simples s é F.
`, res: 'v'
            },
            {
                text: `
(B) O valor lógico da proposição simples p é V
`, res: ''
            },
            {
                text: `
(C) O valor lógico da proposição simples r é F.
`, res: ''
            },
            {
                text: `
(D) O valor lógico da proposição composta (r → s) é V.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
 
   

 
 
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Sejam as proposições simples p: João estuda diariamente e q: Pedro possui um perfil de aprendizagem
convergente. Qual das alternativas une as proposições “p” e “q” de tal forma que para a proposição formada
possuir o valor lógico V, uma das proposições simples que a formará possuirá obrigatoriamente o valor lógico V.
`,
        question: [
            {
                text: `
(A) João estuda diariamente e Pedro possui um perfil de aprendizagem convergente.
`, res: ' '
            },
            {
                text: `
(B) João estuda diariamente ou Pedro possui um perfil de aprendizagem convergente.
`, res: ''
            },
            {
                text: `
(C) Se João estuda diariamente, então Pedro possui um perfil de aprendizagem convergente.
`, res: ''
            },
            {
                text: `
(D) João estuda diariamente se, e somente se, Pedro possui um perfil de aprendizagem convergente.
`, res: ''
            },
            {
                text: `
(E) Ou João estuda diariamente ou Pedro possui um perfil de aprendizagem convergente.
`, res: 'v'
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Analisando as proposições: p: Praticar esportes; q: Ter saúde física; r: Desfrutar de atividades ao ar livre.
Considerando a sentença q→(p ˅ r) é correto afirmar que:
`,
        question: [
            {
                text: `
(A) Ter saúde física e desfrutar de atividades ao ar livre são necessários para praticar esportes.
`, res: ' '
            },
            {
                text: `
(B) Ter saúde física é necessário para praticar esportes ou desfrutar de atividades ao ar livre.
`, res: ''
            },
            {
                text: `
(C) Praticar esportes e desfrutar de atividades ao ar livre são suficientes para ter saúde física.
`, res: ''
            },
            {
                text: `
(D) Praticar esportes ou desfrutar de atividades ao ar livre são necessários para ter saúde física.
`, res: 'v'
            },
            { text: ``, res: '' },
        ],
    },
   
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Qual das alternativas apresenta uma proposição tautológica?
`,
        question: [
            {
                text: `
(A) (q → p) →(p →q)
`, res: ' '
            },
            {
                text: `
(B) (p ∧ q) ↔ (~ p v ~ q)
`, res: ''
            },
            {
                text: `
(C) (p →q) ↔ (~ p v q)
`, res: 'v'
            },
            {
                text: `
(D) ~ (p ∧ ~ q)
`, res: ''
            },
            {
                text: `
(E) p →(p ∧ q)
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2025)

`,
        texto: `
Aurélia teve um problema com seu notebook e o levou para uma assistência técnica. De forma precipitada,
escutou o seguinte possível diagnóstico: A placa mãe está queimada ou a memória é incompatível. <br> <br>
Porém, o técnico responsável pelo laboratório da assistência técnica atestou que o possível diagnóstico era
falso, isto é:
`,
        question: [
            {
                text: `
(A) A placa mãe não está queimada e a memória é compatível.
`, res: 'v'
            },
            {
                text: `
(B) A placa mãe não está queimada ou a memória é incompatível.
`, res: ''
            },
            {
                text: `
(C) A placa mãe está queimada e a memória é compatível.
`, res: ''
            },
            {
                text: `
(D) A placa mãe não está queimada ou a memória é compatível
`, res: ''
            },
            {
                text: `
(E) A placa mãe está queimada e a memória é incompatível.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Escolha a alternativa que corresponde à negação lógica da proposição: “Ana não é médica e Carlos não é
engenheiro”.
`,
        question: [
            {
                text: `
(A) Ana é médica e Carlos é engenheiro.
`, res: ' '
            },
            {
                text: `
(B) Ana não é médica ou Carlos não é engenheiro.
`, res: ''
            },
            {
                text: `
(C) Ana é médica ou Carlos é engenheiro.
`, res: 'v'
            },
            {
                text: `
(D) Se Ana é médica, então Carlos é engenheiro.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Assinale a alternativa que corresponde a negação de “Carlos adora filmes de ação ou Julia adora livros de
mistério”.
`,
        question: [
            {
                text: `
(A) ”Carlos não adora filmes de ação e Julia adora livros de mistério”.
`, res: ' '
            },
            {
                text: `
(B) ”Carlos não adora filmes de ação e Julia não adora livros de mistério”.
`, res: 'v'
            },
            {
                text: `
(C) ”Carlos não adora filmes de ação ou Julia adora livros de mistério”.
`, res: ''
            },
            {
                text: `
(D) ”Carlos adora filmes de ação ou Julia não adora livros de mistério”.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
No Treinamento Físico Militar (T.F.M.) o instrutor afirmou: “- O cadete deve estar aquecido e alongado às
6h para entrar em forma”. No entanto não é verdade que o cadete devia estar aquecido e alongado às 6h para
entrar em forma. É correto concluir que:
`,
        question: [
            {
                text: `
(A) O cadete não deve estar aquecido ou nem deve estar alongado às 6h para entrar em forma.
`, res: 'v'
            },
            {
                text: `
(B) O cadete não deve estar aquecido e nem deve estar alongado às 6h para entrar em forma.
`, res: ''
            },
            {
                text: `
(C) O cadete deve estar aquecido e não deve estar alongado às 6h para entrar em forma.
`, res: ''
            },
            {
                text: `
(D) O cadete não deve estar aquecido ou deve estar alongado às 6h para entrar em forma.
`, res: ''
            },
            {
                text: `
(E) O cadete não deve estar aquecido e deve estar alongado às 6h para entrar em forma.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Qual alternativa apresenta a negação de “Em dia de formatura geral, o rancheiro prepara uma refeição reforçada para os recrutas e o Treinamento físico Militar (TFM) é a prática de algum esporte ou a realização de
alongamentos.”, sabendo-se que: <br> <br>
▪ r: Em dia de formatura geral, o rancheiro prepara uma refeição reforçada para os recrutas; <br>
▪ s: o Treinamento físico Militar (TFM) é a prática de algum esporte; <br>
▪ t: o Treinamento físico Militar (TFM) é a realização de alongamentos.


`,
        question: [
            {
                text: `
(A) ~ r ∧ (s v t)
`, res: ' '
            },
            {
                text: `
(B) ~ r ∧ (~ s v ~ t)
`, res: ''
            },
            {
                text: `
(C) ~ r v (~ s ∧ ~ t)
`, res: 'v'
            },
            {
                text: `
(D) r v (~ s v ~ t)
`, res: ''
            },
            {
                text: `
(E) r → (~ s v ~ t)
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Qual alternativa representa uma equivalência lógica para a proposição “Se o soldado é flagrado na viatura
dormindo, então deverá ser conduzido preso ao quartel sob a alegativa de crime militar”.
`,
        question: [
            {
                text: `
(A) O soldado é flagrado na viatura dormindo ou deverá ser conduzido preso ao quartel sob a alegativa de
crime militar.
`, res: ' '
            },
            {
                text: `
(B) O soldado não é flagrado na viatura dormindo e não deverá ser conduzido preso ao quartel sob a alegativa de crime militar.
`, res: ''
            },
            {
                text: `
(C) O soldado não é flagrado na viatura dormindo ou não deverá ser conduzido preso ao quartel sob a alegativa de crime militar.
`, res: ''
            },
            {
                text: `
(D) O soldado não é flagrado na viatura dormindo e deverá ser conduzido preso ao quartel sob a alegativa
de crime militar.
`, res: ''
            },
            {
                text: `
(E) O soldado não é flagrado na viatura dormindo ou deverá ser conduzido preso ao quartel sob a alegativa
de crime militar.
`, res: 'v'
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Qual a negação da seguinte proposição composta: “u → (~r v s)”?
`,
        question: [
            {
                text: `
(A) ~u v (r ∧ ~s)
`, res: ' '
            },
            {
                text: `
(B) u v (r ∧ ~s)
`, res: ''
            },
            {
                text: `
(C) ~u ∧ (r ∧ ~s)
`, res: ''
            },
            {
                text: `
(D) ~u → ~(~r v s)
`, res: ''
            },
            {
                text: `
(E) u ∧ (r ∧ ~s)
`, res: 'v'
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Assinale a alternativa correta a respeito das Leis de De Morgan:
`,
        question: [
            {
                text: `
(A) ~ (p v q) ↔ ~ p v ~ q
`, res: ' '
            },
            {
                text: `
(B) ~ (p ∧ q) ↔ ~ p v ~ q
`, res: 'v'
            },
            {
                text: `
(C) ~ (p ∧ q) ↔ ~ p v q
`, res: ''
            },
            {
                text: `
(D) ~ (p ∧ q) ↔ ~ p ∧ ~ q
`, res: ''
            },
            {
                text: `
(E) ~ (p ∧ q) ↔ p ∧ q
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
A negação de (p ∧ ~q) é:
`,
        question: [
            {
                text: `
(A) João é jogador de futebol e não pratica natação.
`, res: ' '
            },
            {
                text: `
(B) João não é jogador de futebol ou não pratica natação.
`, res: ''
            },
            {
                text: `
(C) Se João é jogador de futebol então não pratica natação.
`, res: ''
            },
            {
                text: `
(D) João não é jogador de futebol ou pratica natação.
`, res: 'v'
            },
            {
                text: `
(E) João não é jogador de futebol e pratica natação.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
O Teorema na Matemática definido como: “Se um número x é da forma 2p, então x é par”, pode ser reescrito
com o mesmo valor lógico como:
`,
        question: [
            {
                text: `
(A) Um número x é da forma 2p se, e somente se, x é par.
`, res: ' '
            },
            {
                text: `
(B) Se um número x não é da forma 2p, então x é não é par.
`, res: ''
            },
            {
                text: `
(C) Se x não é par, então esse número é da forma 2p
`, res: ''
            },
            {
                text: `
(D) Se x não é par, então esse número não é da forma 2p.
`, res: 'v'
            },
            {
                text: `
(E) Se x é par, então esse número é da forma 2p
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2025)

`,
        texto: `
Considere as seguintes proposições: (i) Se Ângela estuda para concurso, então ela será aprovada. (ii)
Ângela não foi aprovada. (iii) Se Ângelo estuda para o concurso, então ele ajuda Ângela a estudar. (iv) Ângelo
estudou para o concurso. Logo, com essas premissas, podemos afirmar que
`,
        question: [
            {
                text: `
(A) Ângela foi aprovada.
`, res: ' '
            },
            {
                text: `
(B) Ângelo não estudou para o concurso com Ângela.
`, res: ''
            },
            {
                text: `
(C) Ângela estudou para o concurso sozinha.
`, res: ''
            },
            {
                text: `
(D) Ângela não estudou para o concurso.
`, res: 'v'
            },
            {
                text: `
(E) Ângelo e Ângela estudaram para o concurso.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2025)

`,
        texto: `
Se o jardim não estiver bem cuidado, então o passarinho não voará. Se o jardim estiver bem cuidado, então
a borboleta pousará. Independente da borboleta pousar ou não, as crianças brincarão no jardim. Sabe-se que
a borboleta não pousará, logo:
`,
        question: [
            {
                text: `
(A) O jardim estará bem cuidado, o passarinho não voará e as crianças brincarão no jardim.
`, res: ' '
            },
            {
                text: `
(B) O jardim estará bem cuidado, o passarinho voará e as crianças não brincarão no jardim.
`, res: ''
            },
            {
                text: `
(C) O jardim não estará bem cuidado, o passarinho voará e as crianças brincarão no jardim
`, res: ''
            },
            {
                text: `
(D) O jardim estará bem cuidado, o passarinho não voará e as crianças não brincarão no jardim
`, res: ''
            },
            {
                text: `
(E) O jardim não estará bem cuidado, o passarinho não voará e as crianças brincarão no jardim.
`, res: 'v'
            },
        ],
    },
    {
        banca: `
(IDECAN - 2025)

`,
        texto: `
A loja da dona Kamylla organizou um momento de técnicas de vendas com uma empresa de consultoria
estratégica. Em determinado momento, a consultora fez a seguinte declaração: <br> <br>
“Aumentando os investimentos em mídias sociais, então as vendas crescerão. E, caso as vendas cresçam,
poderemos contratar novos colaboradores. De fato, aumentaremos os investimentos em mídias sociais.” <br>
Através da lógica dedutiva, podemos concluir que
`,
        question: [
            {
                text: `
(A) se a loja não contratar novos funcionários, então as vendas não cresceram e os investimentos em mídia
não aumentaram.
`, res: ' '
            },
            {
                text: `
(B) novos colaboradores foram contratados.
`, res: ''
            },
            {
                text: `
(C) se a loja contratou novos colaboradores, então aumentou os investimentos em mídias sociais.
`, res: ''
            },
            {
                text: `
(D) as vendas crescerão e a loja poderá contratar novos colaboradores.
`, res: 'v'
            },
            {
                text: `
(E) os investimentos em mídias sociais não aumentaram, implicando uma queda do número de vendas.
`, res: ''
            },
        ],
    },
    {
        banca: `
(IDECAN - 2024)

`,
        texto: `
O coordenador de projetos de uma agência de design se reuniu com os designers gráficos Felipe, Gabriela,
Heitor, Ícaro e Joana sobre o uso de softwares de design e concluiu que: Joana usa o Photoshop; se Ícaro usa
o Photoshop, então Heitor usa o Illustrator; se Heitor usa o Illustrator, então Felipe usa o Photoshop; se Felipe
usa o Photoshop, então Gabriela usa o Illustrator; se Ícaro não usa o Photoshop, então Joana também não o
faz. Sendo assim, assinale a alternativa correta.
`,
        question: [
            {
                text: `
(A) Felipe usa o Illustrator.
`, res: ' '
            },
            {
                text: `
(B) Joana usa o Illustrator.
`, res: ''
            },
            {
                text: `
(C) Heitor não usa o Illustrator.
`, res: ''
            },
            {
                text: `
(D) Gabriela usa o Illustrator.
`, res: 'v'
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Os amigos Abel, Breno e Carlos torcem para os seguintes times de futebol: Flamengo, Vasco ou Fluminense,
não necessariamente nesta ordem. Obviamente, cada um deles torce para um único time de futebol. <br>
Considere que: <br> <br>
I.Se Abel torce para o Vasco, então Breno não é flamenguista. <br> <br>
II.Breno é flamenguista se, e somente se, Carlos torce para o fluminense. <br> <br>
Sabendo que a afirmação I é falsa, é correto dizer que:
`,
        question: [
            {
                text: `
(A) Carlos torce para o fluminense e a afirmação II é verdadeira.
`, res: 'v'
            },
            {
                text: `
(B) Abel torce para o Vasco, Breno torce para o Flamengo, Carlos torce para o Fluminense e a afirmação II
é falsa.
`, res: ''
            },
            {
                text: `
(C) Carlos é flamenguista e a afirmação II é falsa.
`, res: ''
            },
            {
                text: `
(D) Carlos é vascaíno e a afirmação II é falsa.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Observe as seguintes premissas com relação aos amigos Jorge, Pedro, Manuel e Paulo: <br> <br>
▪Jorge é casado ou Pedro é casado. <br>
▪Se Jorge é casado, então Manuel é solteiro. <br>
▪Manuel é casado se, e somente se, Paulo é solteiro. <br>
▪Paulo é solteiro. <br> <br>
Considerando tais premissas, pode-se afirmar que:
`,
        question: [
            {
                text: `
(A) Manuel e Paulo são solteiros.
`, res: ' '
            },
            {
                text: `
(B) Pedro e Manuel são casados.
`, res: 'v'
            },
            {
                text: `
(C) Jorge e Paulo são solteiros.
`, res: ''
            },
            {
                text: `
(D) Jorge e Pedro são casados.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Considere as afirmações a seguir: <br> <br>
I.Se Carlos é advogado, então Daniela é engenheira. <br>
II.Amanda é jornalista ou Daniela é engenheira. <br> <br>
Considerando que a afirmação (I) é verdadeira e a afirmação (II) é falsa, conclui-se que:
`,
        question: [
            {
                text: `
(A) Carlos é advogado ou Daniela é engenheira.
`, res: ' '
            },
            {
                text: `
(B) Carlos é advogado e Daniela não é engenheira.
`, res: ''
            },
            {
                text: `
(C) Se Carlos é advogado, então Amanda não é jornalista.
`, res: 'v'
            },
            {
                text: `
(D) Ou Carlos não é advogado ou Amanda não é jornalista.
`, res: ''
            },
            {
                text: `
(E) Amanda não é jornalista se, e somente se, Carlos for advogado.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Se o SD PM 45.345 solicitou afastamento não remunerado da corporação durante dois anos, então a escala
de serviço sofre alteração no quartel. A escala de serviço sofre alteração no quartel ou o comandante deve
solicitar um novo policial ao comando geral. <br> <br>
Considerando que a escala de serviço não sofre alteração no quartel, pode-se afirmar corretamente que:
`,
        question: [
            {
                text: `
(A) O SD PM 45.345 não solicitou afastamento não remunerado da corporação durante dois anos.
`, res: 'v'
            },
            {
                text: `
(B) O SD PM 45.345 solicitou afastamento não remunerado da corporação durante dois anos.
`, res: ''
            },
            {
                text: `
(C) O comandante não deve solicitar um novo policial ao comando geral.
`, res: ''
            },
            {
                text: `
(D) O SD PM 45.345 solicitou afastamento não remunerado da corporação durante dois anos e o comandante
não deve solicitar um novo policial ao comando geral.
`, res: ''
            },
            {
                text: `
(E) O SD PM 45.345 solicitou afastamento não remunerado da corporação durante dois anos e o comandante
deve solicitar um novo policial ao comando geral.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Considere verdadeiras as afirmações a seguir: <br> <br>
▪ Todos os pássaros voam. <br>
▪ Todos os pássaros têm duas asas. <br>
▪ Alguns patos imitam o voo dos pássaros. <br>
▪ Nem todos os pássaros cantam, e algumas corujas chirriam. <br> <br>
Diante de tais informações, pode-se concluir, corretamente, que:
`,
        question: [
            {
                text: `
(A) as corujas que chirriam expulsam os pássaros que não cantam.
`, res: ' '
            },
            {
                text: `
(B) os pássaros que voam têm duas asas.
`, res: 'v'
            },
            {
                text: `
(C) alguns patos imitam o chirriar das corujas.
`, res: ''
            },
            {
                text: `
(D) ou as corujas chirriam ou as corujas caçam.
`, res: ''
            },
            {
                text: `
(E) alguns pássaros não possuem duas asas e não voam.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Se “alguns cientistas são agnósticos” e “todos os agnósticos são críticos”, então necessariamente:
`,
        question: [
            {
                text: `
(A) Algum cientista é crítico.
`, res: 'v'
            },
            {
                text: `
(B) Todo crítico é agnóstico.
`, res: ''
            },
            {
                text: `
(C) Nenhum crítico é cientista.
`, res: ''
            },
            {
                text: `
(D) Todo agnóstico é cientista.
`, res: ''
            },
            {
                text: `
(E) Nenhum cientista não é crítico.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)
`,
        texto: `
Se nenhum X é Y, e todos os Z são Y, então, é correto afirmar que:

`,
        question: [
            {
                text: `
(A) Nenhum Z é X.
`, res: 'v'
            },
            {
                text: `
(B) Alguns X são Z.
`, res: ''
            },
            {
                text: `
(C) Alguns Z são X.
`, res: ''
            },
            {
                text: `
(D) Todos os Z são X.
`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Sabendo que todos os alunos que estudam Matemática fazem exercícios diariamente, que alguns estudantes
que fazem exercícios diariamente são premiados e que nenhum aluno premiado estuda História, pode-se
afirmar que:
`,
        question: [
            {
                text: `
(A) Todos os alunos que estudam História não fazem exercícios diariamente.
`, res: ' '
            },
            {
                text: `
(B) Nenhum aluno que estuda História faz exercícios diariamente.
`, res: ''
            },
            {
                text: `
(C) Alguns alunos que fazem exercício estudam Matemática.
`, res: 'v'
            },
            {
                text: `
(D) Todos os alunos premiados estudam Matemática.
`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
P9 – RACIOCÍNIO LÓGICO <br> <br>
Ao analisar uma expressão muito utilizada na caserna “todo soldado de folga que esteja no quartel está à
procura de serviço”, é possível afirmar que:
`,
        question: [
            {
                text: `
(A) O conjunto dos soldados de folga no quartel contém o conjunto de pessoas que estão à procura de
serviço.
`, res: ' '
            },
            {
                text: `
(B) Todos as pessoas que estão à procura de serviço são soldados de folga no quartel.
`, res: ''
            },
            {
                text: `
(C) O conjunto de todas as pessoas que estão à procura de serviço contém o conjunto dos soldados que
estão de folga no quartel.
`, res: 'v'
            },
            {
                text: `
(D) Algum soldado de folga que esteja no quartel não está à procura de serviço.
`, res: ''
            },
            {
                text: `
(E) Existe pelo menos um soldado de folga que esteja no quartel não está à procura de serviço.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Considerando “Todo esporte é saudável” como uma proposição verdadeira, correto afirmar que:
`,
        question: [
            {
                text: `
(A) Nenhum esporte é saudável – é uma proposição necessariamente verdadeira.
`, res: ' '
            },
            {
                text: `
(B) Algum esporte é saudável – é uma proposição necessariamente verdadeira.
`, res: 'v'
            },
            {
                text: `
(C) Algum esporte não é saudável – é uma proposição verdadeira ou falsa.
`, res: ''
            },
            {
                text: `
(D) Algum esporte é saudável – é uma proposição verdadeira ou falsa.
`, res: ''
            },
            {
                text: `
(E) Algum esporte não é saudável – é uma proposição necessariamente verdadeira.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
A 1ª Companhia do 2º batalhão de policiamento da capital receberá os pelotões alfa e beta de recrutas do
3º Curso de Formação de Soldados de Fileiras do Estado. Seja X, o conjunto formado por todos os recrutas do
pelotão alfa, Y, do pelotão Beta e Z, todos recrutas da companhia. <br> <br>
A respeito dos quantificadores, assinale a alternativa correta:
`,
        question: [
            {
                text: `
(A) Sobre proposições do tipo “Todo X é Z”, pode-se afirmar que são apresentadas como X ⊃ Z.
`, res: ' '
            },
            {
                text: `
(B) Sobre proposições do tipo “Algum Y é Z”, pode-se afirmar Z ∩ Y = ϕ.
`, res: ''
            },
            {
                text: `
(C) Sobre proposições do tipo “Nenhum X é Y”, pode-se afirmar X ∩ Y ≠ ϕ.
`, res: ''
            },
            {
                text: `
(D) Sobre proposições do tipo “Algum X é Z”, pode-se afirmar que X ∩ Z = X.
`, res: 'v'
            },
            {
                text: `
(E) Sobre proposições do tipo “Algum Y é Z”, pode-se afirmar Z ⊃ Y.
`, res: ''
            },
        ],
    },
  
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Se é verdade que “Todo bombeiro é valente” e que “Nenhum fraco é bombeiro”, então, também é necessariamente
verdade que:
`,
        question: [
            {
                text: `
(A) Algum fraco é valente.
`, res: ' '
            },
            {
                text: `
(B) Nenhum fraco é valente.
`, res: ''
            },
            {
                text: `
(C) Todo valente é fraco.
`, res: ''
            },
            {
                text: `
(D) Algum valente não é bombeiro.
`, res: 'v'
            },
            {
                text: `
(E) Nenhum valente é fraco.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2022)

`,
        texto: `
Sabendo-se que todos os jogadores da seleção brasileira treinam em times de grande referência internacional
e possuem uma explosão física diferenciada, é possível afirmar que:
`,
        question: [
            {
                text: `
(A) Existe jogador da seleção brasileira que treina em time de grande referência internacional e não possui
uma explosão física diferenciada.
`, res: ' '
            },
            {
                text: `
(B) Não existe jogador da seleção brasileira que treina em time de grande referência internacional e que
possui uma explosão física diferenciada.
`, res: ''
            },
            {
                text: `
(C) Pelo menos um jogador da seleção brasileira não treina em time de grande referência internacional.
`, res: ''
            },
            {
                text: `
(D) Existem jogadores que treinam em time de grande referência internacional e que não jogam pela seleção
brasileira.
`, res: 'v'
            },
            {
                text: `
(E) Todos os jogadores que possuem explosão física diferenciada fazem parte da seleção brasileira.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Para participar de um evento jurídico voltado aos operadores do direito, os interessados devem fazer sua
inscrição e seu credenciamento. Com base nessa premissa, é correto afirmar que, se um profissionaL
`,
        question: [
            {
                text: `
(A) fizer a inscrição e fizer o credenciamento, ele não poderá participar do evento.
`, res: ' '
            },
            {
                text: `
(B) fizer a inscrição, mas não fizer o credenciamento, ele pode participar do evento.
`, res: ''
            },
            {
                text: `
(C) não fizer a inscrição, mas fizer o credenciamento, ele pode participar do evento.
`, res: ''
            },
            {
                text: `
(D) não fizer a inscrição ou não fizer o credenciamento, ele não poderá participar do evento.
`, res: 'v'
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2025)

`,
        texto: `
Dona Guilhermina teve três filhas – Amanda, Beatriz e Corrinha – que hoje atuam nas seguintes áreas: arquitetura,
medicina e economia, não necessariamente nessa ordem. Porém, sabe-se que a arquiteta é solteira.
Beatriz casou e não é economista. Corrinha não é arquiteta. <br> <br>
Com base nessas informações, podemos afirmar quE
`,
        question: [
            {
                text: `
(A) Amanda é arquiteta, Beatriz é economista e Corrinha é médica.
`, res: ' '
            },
            {
                text: `
(B) Amanda é médica, Beatriz é arquiteta e Corrinha é economista.
`, res: ''
            },
            {
                text: `
(C) Amanda é economista, Beatriz é arquiteta e Corrinha é médica.
`, res: ''
            },
            {
                text: `
(D) Amanda é arquiteta, Beatriz é médica e Corrinha é economista.
`, res: 'v'
            },
            {
                text: `
(E) Amanda é médica, Beatriz é economista e Corrinha é arquiteta.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Em uma licitação para fornecimento de bebidas não alcoólicas, participaram os representantes José, Marcos,
Danilo e Wilson. Durante a apresentação das propostas José encontrava-se com a melhor oferta; Marcos
não estava em primeiro na classificação; Danilo tinha proposta pior que Marcos; e Wilson tinha preços superiores
ao de Danilo. Nessa situação, é correto afirmar que o representante com a segunda melhor proposta foi:
`,
        question: [
            {
                text: `
(A) José.
`, res: ' '
            },
            {
                text: `
(B) Danilo.
`, res: ''
            },
            {
                text: `
(C) Marcos.
`, res: 'v'
            },
            {
                text: `
(D) Wilson.
`, res: ''
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Joaquim, um advogado residente na cidade X, marcou uma reunião a ser realizada na cidade Z com Pedro,
Antônio e Rafael, a fim de discutir um importante caso. Ao organizar o transporte até o local marcado, ele descobriu
que: <br> <br>
▪Antônio não tem carro e mora mais perto de Joaquim. <br>
▪Pedro tem carro e mora mais próximo de Antônio.<br>

▪Antônio não tem carro e mora em outro estado.<br>

▪Joaquim mora próximo de Rafael que tem carro e mora entre Antônio e Pedro.<br>
<br>

De acordo com as informações prestadas, considerando que os quatro viajarão juntos, a pessoa mais adequada
para dar carona aos demais é:
`,
        question: [
            {
                text: `
(A) Antônio
`, res: ' '
            },
            {
                text: `
(B) Joaquim.
`, res: ''
            },
            {
                text: `
(C) Pedro.
`, res: ''
            },
            {
                text: `
(D) Rafael.
`, res: 'v'
            },
            {
                text: ``, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Rodrigo, casado com Sissi, é um rapaz alto que gosta da cor verde e seu vizinho, um rapaz magro, prefere a
cor azul. Alex, rapaz baixo, vizinho de Clarice, prefere a cor amarela. Ivan, de estatura mediana, gosta de azul e
é vizinho de Mário, um rapaz baixo que gosta da cor preta e também é vizinho de Clarice. Diante de tal cenário,
pode-se afirmar que o vizinho de Rodrigo é:
`,
        question: [
            {
                text: `
(A) Ivan, que prefere a cor azul.
`, res: 'v'
            },
            {
                text: `
(B) Mário, que prefere a cor preta.
`, res: ''
            },
            {
                text: `
(C) Clarice, que prefere a cor azul.
`, res: ''
            },
            {
                text: `
(D) Alex, que prefere a cor amarela.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Em uma empresa, quatro gerentes, Carla, Diego, Fernanda e Gabriel, trabalham em quatro departamentos
diferentes: Vendas, Marketing, Recursos Humanos e Finanças. Sabe-se que: <br> <br>
Diego não trabalha em Vendas; Fernanda trabalha vizinho ao departamento de Marketing; Gabriel trabalha
no departamento de Finanças; Quem trabalha no departamento de Vendas, trabalha próximo ao setor de Fernanda.
Determine qual é a distribuição correta dos departamentos onde trabalham Carla, Diego, Fernanda e
Gabriel, respectivamente.
`,
        question: [
            {
                text: `
(A) Vendas; Marketing; Recursos Humanos e Finanças.
`, res: 'v'
            },
            {
                text: `
(B) Recursos Humanos; Vendas; Marketing e Finanças.
`, res: ''
            },
            {
                text: `
(C) Finanças; Vendas; Marketing e Recursos Humanos.
`, res: ''
            },
            {
                text: `
(D) Recursos Humanos; Finanças; Vendas e Marketing.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Em um clube, quatro sócios, Pedro, Lucas, Thiago e Ana, moram em quatro bairros diferentes: Centro, Jardim,
Lagoa e Morumbi. Sabe-se que: Lucas não mora no Jardim nem no Centro; Thiago mora a 15 km do bairro
Lagoa; Ana mora no Morumbi; Quem mora no Jardim mora próximo de Thiago. Determine qual é a distribuição
correta dos bairros onde moram Pedro, Lucas, Thiago e Ana.
`,
        question: [
            {
                text: `
(A) Pedro mora no Jardim, Lucas mora no Centro, Thiago mora no Lagoa, Ana mora no Morumbi.
`, res: ' '
            },
            {
                text: `
(B) Pedro mora no Jardim, Lucas mora no Lagoa, Thiago mora no Centro, Ana mora no Morumbi.
`, res: 'v'
            },
            {
                text: `
(C) Pedro mora no Centro, Lucas mora no Lagoa, Thiago mora no Jardim, Ana mora no Morumbi.
`, res: ''
            },
            {
                text: `
(D) Pedro mora no Lagoa, Lucas mora no Jardim, Thiago mora no Centro, Ana mora no Morumbi.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2023)

`,
        texto: `
No quadro de acesso para a promoção a Capitão, estão concorrendo quatro Tenentes amigos para quatro
vagas por merecimento: Ten PM Brito, Ten PM Serpa, Ten PM Marcelo e o Ten PM Cavalcante. O Ten PM Brito
é o que melhor se encontra posicionado no quadro, o Ten PM Serpa não está em primeiro, o Ten PM Marcelo
está na frente do Ten PM Cavalcante e este abaixo do Ten PM Serpa. <br> <br>
Diante dessa situação, quais oficiais poderiam estar em segunda melhor posição no quadro de acesso?
`,
        question: [
            {
                text: `
(A) Ten PM Brito e Ten PM SerpA
`, res: ' '
            },
            {
                text: `
(B) Ten PM Marcelo e Ten PM SerpA
`, res: 'v'
            },
            {
                text: `
(C) Ten PM Serpa e Ten PM CavalcantE
`, res: ''
            },
            {
                text: `
(D) Ten PM Marcelo e Ten PM CavalcantE
`, res: ''
            },
            {
                text: `
(E) Ten PM Brito e Ten PM Cavalcante
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2023)

`,
        texto: `
Em uma cidade fictícia chamada “Cidadania Ideal,” trabalham três analistas chamados de Augusto, Bruno e
Conrado. Estes trabalham em três diferentes agências governamentais responsáveis por implementar políticas
públicas: a agência de educação, a agência de saúde, e a agência de habitação, não necessariamente nesta
ordem. Cada um deles desempenha um papel crucial na melhoria da qualidade de vida dos cidadãos e, além
disso, eles utilizam diferentes métodos de comunicação para interagir com a população: redes sociais, reuniões
presenciais e panfletagem. Considere as afirmações a seguir:  <br> <br>
▪O analista Augusto trabalha na agência de saúde. <br>
▪O analista Conrado se comunica com a população por meio de panfletagem. <br>
▪O analista, que trabalha na agência de habitação, utiliza as redes sociais para se comunicar com a população. <br> <br>
Com base nestas informações, pode-se concluir corretamente que o analistA
`,
        question: [
            {
                text: `
(A) Conrado trabalha na agência de habitação.
`, res: ' '
            },
            {
                text: `
(B) Bruno utiliza redes sociais para se comunicar com a população.
`, res: 'v'
            },
            {
                text: `
(C) que trabalha na agência de educação, utiliza reuniões presenciais para comunicação.
`, res: ''
            },
            {
                text: `
(D) que trabalha na agência de saúde, utiliza panfletagem como método de comunicação.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Os amigos Aldo, Bernardo e Cláudio têm preferências distintas por sabores de refrigerante. Cada um deles
prefere um único tipo de sabor, e quaisquer dois deles sempre preferem sabores diferentes. Sabendo que os
sabores em questão são cola, guaraná e limão, cada um deles fez uma afirmação: <br> <br>
Aldo: “eu gosto de refrigerante de cola.” <br>
Bernardo: “meu refrigerante preferido é de sabor limão.” <br>
Cláudio: “Bernardo prefere refrigerante de cola ou Aldo prefere refrigerante de limão.” <br> <br>
Sabendo que somente um deles mentiu, é correto afirmar que:
`,
        question: [
            {
                text: `
(A) Bernardo prefere refrigerante de cola.
`, res: ' '
            },
            {
                text: `
(B) Aldo não prefere refrigerante de cola e Cláudio prefere refrigerante de guaraná.
`, res: ''
            },
            {
                text: `
(C) Se Aldo não prefere refrigerante de cola, então Bernardo prefere refrigerante de limão.
`, res: 'v'
            },
            {
                text: `
(D) Se Cláudio não prefere refrigerante de cola, então Bernardo prefere refrigerante de guaraná.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2023)

`,
        texto: `
Quatro pessoas estão participando de uma dinâmica, na qual precisam adivinhar quem é a professora. <br>
Para isso, fazem as seguintes declarações: <br> <br>
▪Paula: Melissa é a professora <br>
▪Ana: eu não sou professora <br>
▪Melissa: Rafaela é a professora <br>
▪Rafaela: Melissa está mentindo <br> <br>
Sabendo-se que apenas uma delas está mentindo, a professora É
`,
        question: [
            {
                text: `
(A) Rafaela
`, res: ' '
            },
            {
                text: `
(B) Paula
`, res: ''
            },
            {
                text: `
(C) Ana
`, res: ''
            },
            {
                text: `
(D) Melissa
`, res: 'v'
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2025)

`,
        texto: `
Considere a sequência lógica dada por 2, 6, 12, 20, 30, 42, … <br> <br>
Mantendo-se o padrão, afirma-se que o trigésimo termo será
`,
        question: [
            {
                text: `
(A) 1080.
`, res: ' '
            },
            {
                text: `
(B) 634.
`, res: ''
            },
            {
                text: `
(C) 786.
`, res: ''
            },
            {
                text: `
(D) 848.
`, res: ''
            },
            {
                text: `
(E) 930.
`, res: 'v'
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2025)

`,
        texto: `
Em uma sequência de figuras geométricas, cada figura é composta por um número de triângulos. A primeira
figura tem 1 triângulo, a segunda tem 3 triângulos, a terceira tem 6 triângulos, a quarta tem 10 triângulos, e
assim por diante. Determine quantos triângulos estarão na sexta figura da sequência.
`,
        question: [
            {
                text: `
(A) 16.
`, res: ' '
            },
            {
                text: `
(B) 19.
`, res: ''
            },
            {
                text: `
(C) 21.
`, res: 'v'
            },
            {
                text: `
(D) 23.
`, res: ''
            },
            {
                text: `
(E) 25.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2025)     

`,
        texto: `
Um estudante observa padrões em uma sequência codificada em um jogo: <br> <br>
1, 4, 3, 8, 5, 12, 7, 16, ... <br> <br>
Determine qual é o décimo termo da sequência.
`,
        question: [
            {
                text: `
(A) 9
`, res: ' '
            },
            {
                text: `
(B) 11
`, res: ''
            },
            {
                text: `
(C) 15
`, res: ''
            },
            {
                text: `
(D) 20
`, res: 'v'
            },
            {
                text: `
(E) 25
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Analise a sequência numérica 101, 141, 121, 191, X, 241, 161, 291, ... . <br> <br>
O valor de X, termo ausente na sequência, é de:
`,
        question: [
            {
                text: `
(A) 141.
`, res: 'v'
            },
            {
                text: `
(B) 181.
`, res: ''
            },
            {
                text: `
(C) 171.
`, res: ''
            },
            {
                text: `
(D) 161.
`, res: ''
            },
            {
                text: `
(E) 151.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Rute elaborou uma recepção especial para seu filho, que retornava de uma viagem. Para isso, ela encomendou
uma grande faixa exibindo letras dispostas em uma sequência, mantendo sempre o mesmo padrão:
SEJABEMVINDOSEJABEMVINDOSEJABEMVINDO… . Diante disso, pode-se afirmar que a 605ª letra dessa
sequência é:
`,
        question: [
            {
                text: `
(A) B.
`, res: 'v'
            },
            {
                text: `
(B) A.
`, res: ''
            },
            {
                text: `
(C) E.
`, res: ''
            },
            {
                text: `
(D) D.
`, res: ''
            },
            {
                text: `
(E) S.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Sabendo que o alfabeto brasileiro contém 26 letras, analise a seguinte série lógica: <br> <br>
A, A, B, C, E, H, ... <br> <br>
O próximo termo da série é a letra:
`,
        question: [
            {
                text: `
(A) S.
`, res: ' '
            },
            {
                text: `
(B) Q.
`, res: ''
            },
            {
                text: `
(C) O.
`, res: ''
            },
            {
                text: `
(D) M.
`, res: 'v'
            },
            {
                text: `
(E) K.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Na sequência numérica temos: (8; 1,6; 0,32; ...). O quinto termo dessa sequência é:
`,
        question: [
            {
                text: `
(A) 0,0128
`, res: 'v'
            },
            {
                text: `
(B) 0,04
`, res: ''
            },
            {
                text: `
(C) 0,08
`, res: ''
            },
            {
                text: `
(D) 0,16
`, res: ''
            },
            {
                text: `
(E) 0,064
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Ana escreveu a seguinte sequência: −4, −1, 4, 11, X. Seguindo o padrão em que Ana pensou, é correto
afirmar que o termo ocupado pela letra X é:
`,
        question: [
            {
                text: `
(A) 27
`, res: ' '
            },
            {
                text: `
(B) 20
`, res: 'v'
            },
            {
                text: `
(C) 23
`, res: ''
            },
            {
                text: `
(D) 25
`, res: ''
            },
            {
                text: `
(E) 21
`, res: ''
            },
        ],
    },
    {
        banca: `
(IDECAN - 2024)

`,
        texto: `
Um engenheiro está analisando o padrão de desgaste de uma peça em uma máquina, no qual o desgaste é
registrado como uma sequência de números. Ele observa que os registros de desgaste são: 0, 7, 26, 63, 124,
... Ele percebe que esses números seguem um padrão matemático. Determine qual é o próximo número da
sequência.
`,
        question: [
            {
                text: `
(A) 213.
`, res: ' '
            },
            {
                text: `
(B) 221.
`, res: ''
            },
            {
                text: `
(C) 215.
`, res: 'v'
            },
            {
                text: `
(D) 217.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Considere a sequência onde cada termo é a soma dos quadrados dos dígitos do termo anterior: <br> <br>
9, 81, 65, 61, 37, 58, ... <br> <br>
Determine qual é o próximo número da sequência.
`,
        question: [
            {
                text: `
(A) 89.
`, res: 'v'
            },
            {
                text: `
(B) 57.
`, res: ''
            },
            {
                text: `
(C) 75.
`, res: ''
            },
            {
                text: `
(D) 49.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
João é um botânico que estuda o crescimento de uma espécie rara de planta. Ele percebeu que o número
de novas folhas que a planta produz a cada mês segue uma sequência específica. Após observar a planta por
vários meses, ele registrou o número de novas folhas produzidas a cada mês na seguinte ordem: <br> <br>
2, 3, 4, 6, 9, 14, 22, 35, 56,... <br> <br>
Se o padrão continuar, calcule quantas folhas novas a planta produzirá no próximo mês.
`,
        question: [
            {
                text: `
(A) 90.
`, res: 'v'
            },
            {
                text: `
(B) 89.
`, res: ''
            },
            {
                text: `
(C) 88.
`, res: ''
            },
            {
                text: `
(D) 91.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Considerando a sequência {2, 6, 12, 20, 30, ...}, pode-se afirmar que o sexto termo que a integra é:
`,
        question: [
            {
                text: `
(A) 40.
`, res: ' '
            },
            {
                text: `
(B) 42.
`, res: 'v'
            },
            {
                text: `
(C) 44.
`, res: ''
            },
            {
                text: `
(D) 46.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
(IDECAN - 2024)

`,
        texto: `
Considerando a sequência de números {1, 1, 2, 6, 24, 120,...}, pode-se afirmar que o sétimo termo dela será:
`,
        question: [
            {
                text: `
(A) 240.
`, res: ' '
            },
            {
                text: `
(B) 360.
`, res: ''
            },
            {
                text: `
(C) 720.
`, res: 'v'
            },
            {
                text: `
(D) 1080.
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Ana escreveu a seguinte sequência: −4, −1, 4, 11, X. Seguindo o padrão em que Ana pensou, é correto
afirmar que o termo ocupado pela letra X É
`,
        question: [
            {
                text: `
(A) 21.
`, res: ' '
            },
            {
                text: `
(B) 27.
`, res: ''
            },
            {
                text: `
(C) 25.
`, res: ''
            },
            {
                text: `
(D) 23.
`, res: ''
            },
            {
                text: `
(E) 20.
`, res: 'v'
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2024)

`,
        texto: `
Uma sequência de letras é formada pela palavra “MATEMATICA” repetida infinitas vezes. No entanto, à
cada repetição, a palavra é invertida, tal qual especificado a seguir: <br> <br>
{ M A T E M A T I C A A C I T A M E T A M M A T E M A T I C A A C I T A M E T A M ...}  <br> <br>
Diante do exposto, pode-se determinar que a 2024ª letra da sequência é:
`,
        question: [
            {
                text: `
(A) A.
`, res: ' '
            },
            {
                text: `
(B) E.
`, res: 'v'
            },
            {
                text: `
(C) I.
`, res: ''
            },
            {
                text: `
(D) M.
`, res: ''
            },
            {
                text: `
(E) T.
`, res: ''
            },
        ],
    },
    {
        banca: `
 (IDECAN - 2023)

`,
        texto: `
Observe a sequência numérica a seguir: 3, 4, 7, A, B, 28, 39... <br> <br>
Qual é o resultado de A multiplicado por B?
`,
        question: [
            {
                text: `
(A) 228
`, res: 'v'
            },
            {
                text: `
(B) 198
`, res: ''
            },
            {
                text: `
(C) 208
`, res: ''
            },
            {
                text: `
(D) 218
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2023)

`,
        texto: `
Maria decide criar uma sequência numérica que segue determinado padrão lógico e anota os primeiros
termos em um bloco de notas, registrados de acordo com o descrito abaixo: <br> <br>
(2, 3, 5, 7, 10, 14, 20, 29, 43, 65, ...) <br> <br>
Com base nesse padrão lógico, o próximo termo dessa sequência É
`,
        question: [
            {
                text: `
(A) 84.
`, res: ' '
            },
            {
                text: `
(B) 88.
`, res: ''
            },
            {
                text: `
(C) 96.
`, res: ''
            },
            {
                text: `
(D) 100.
`, res: 'v'
            },
            { text: ``, res: '' },
        ],
    },
    {
        banca: `
 (IDECAN - 2023)

`,
        texto: `
A sequência de números 0, 1, 1, 2, 3, 5, 8, 13... é conhecida como sequência de Fibonacci. Considerando
que os três próximos termos sejam definidos como a, b e c, ou seja, a sequência se expandirá da seguinte
forma 0, 1, 1, 2, 3, 5, 8, 13, a, b, c… Assim, a razão entre (a+b) e c, será igual a:
`,
        question: [
            {
                text: `
(A) 1
`, res: 'v'
            },
            {
                text: `
(B)2
`, res: ''
            },
            {
                text: `
(C)3
`, res: ''
            },
            {
                text: `
(D)4
`, res: ''
            },
            { text: ``, res: '' },
        ],
    },
    
  
  


]

      localStorage.setItem("raciocinioques",cont);  

nbanca.innerHTML = questoes[cont].banca;
questiona.innerHTML = questoes[cont].texto;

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
              localStorage.setItem("raciocinioques",cont);  

        reset();

        nbanca.innerHTML = questoes[cont].banca;
        questiona.innerHTML = questoes[cont].texto;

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
function volta() {
    if (cont > 0) {
        cont--;
              localStorage.setItem("raciocinioques",cont);  

        reset();
        nbanca.innerHTML = questoes[cont].banca;
        questiona.innerHTML = questoes[cont].texto;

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
