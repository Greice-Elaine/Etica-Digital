/*=========================================================
        PROJETO ÉTICA DIGITAL
        ETAPA 3A
        Acessibilidade
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

/*=========================================================
        ELEMENTOS
=========================================================*/

const body = document.body;

const html = document.documentElement;

const btnAccessibility =
document.getElementById("btn-accessibility");

const menuAccessibility =
document.getElementById("accessibility-menu");

const btnIncrease =
document.getElementById("btn-font-increase");

const btnDecrease =
document.getElementById("btn-font-decrease");

const btnReset =
document.getElementById("btn-font-reset");

const btnTheme =
document.getElementById("btn-theme-toggle");

const btnContrast =
document.getElementById("btn-contrast");

const btnRead =
document.getElementById("btn-read-text");

const btnStop =
document.getElementById("btn-stop-text");


/*=========================================================
        PAINEL
=========================================================*/

btnAccessibility.addEventListener("click",()=>{

menuAccessibility.classList.toggle("hidden");

const expanded =
btnAccessibility.getAttribute("aria-expanded")==="true";

btnAccessibility.setAttribute(
"aria-expanded",
!expanded
);

});


/*=========================================================
        TAMANHO DA FONTE
=========================================================*/

let fontSize =
Number(localStorage.getItem("fontSize")) || 100;

html.style.fontSize = `${fontSize}%`;

function saveFont(){

localStorage.setItem(
"fontSize",
fontSize
);

}

btnIncrease.addEventListener("click",()=>{

if(fontSize<150){

fontSize+=10;

html.style.fontSize=`${fontSize}%`;

saveFont();

}

});

btnDecrease.addEventListener("click",()=>{

if(fontSize>80){

fontSize-=10;

html.style.fontSize=`${fontSize}%`;

saveFont();

}

});

btnReset.addEventListener("click",()=>{

fontSize=100;

html.style.fontSize="100%";

saveFont();

});


/*=========================================================
        MODO ESCURO
=========================================================*/

const savedTheme =
localStorage.getItem("theme");

if(savedTheme==="dark"){

html.setAttribute(
"data-theme",
"dark"
);

btnTheme.innerHTML="☀️ Modo Claro";

}

btnTheme.addEventListener("click",()=>{

const dark =
html.getAttribute("data-theme")==="dark";

if(dark){

html.removeAttribute("data-theme");

btnTheme.innerHTML="🌙 Modo Escuro";

localStorage.setItem(
"theme",
"light"
);

}else{

html.setAttribute(
"data-theme",
"dark"
);

btnTheme.innerHTML="☀️ Modo Claro";

localStorage.setItem(
"theme",
"dark"
);

}

});


/*=========================================================
        ALTO CONTRASTE
=========================================================*/

const savedContrast =
localStorage.getItem("contrast");

if(savedContrast==="on"){

body.classList.add("high-contrast");

}

btnContrast.addEventListener("click",()=>{

body.classList.toggle("high-contrast");

localStorage.setItem(

"contrast",

body.classList.contains("high-contrast")
?"on":"off"

);

});


/*=========================================================
        LEITOR DE VOZ
=========================================================*/

let speech = null;

function readPage(){

window.speechSynthesis.cancel();

speech =
new SpeechSynthesisUtterance();

speech.lang="pt-BR";

speech.rate=1;

speech.pitch=1;

speech.text=document.querySelector("main").innerText;

window.speechSynthesis.speak(speech);

}

btnRead.addEventListener("click",readPage);

btnStop.addEventListener("click",()=>{

window.speechSynthesis.cancel();

});


/*=========================================================
        BOTÃO VOLTAR AO TOPO
=========================================================*/

const btnTop =
document.getElementById("btn-topo");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

btnTop.classList.add("show");

}else{

btnTop.classList.remove("show");

}

});

btnTop.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/*=========================================================
        ANIMAÇÃO AO ROLAR
=========================================================*/

const reveals =
document.querySelectorAll(

".card,.intro-card,.stat-card,.tip-card,.timeline-item,.interactive-box"

);

const revealOnScroll=()=>{

const trigger=
window.innerHeight*0.85;

reveals.forEach(item=>{

const top=
item.getBoundingClientRect().top;

if(top<trigger){

item.classList.add("fade-in");

}

});

};

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();
  /*=========================================================
            ETAPA 3B
      REFLEXÕES E CONTADORES
=========================================================*/


/*=========================================================
            REFLEXÕES
=========================================================*/

const quoteDisplay =
document.getElementById("quote-display");

const btnNewQuote =
document.getElementById("btn-new-quote");

const reflections=[

"Antes de compartilhar uma informação, confirme se ela é verdadeira.",

"A internet nunca esquece. Pense antes de publicar.",

"Respeito também faz parte da tecnologia.",

"Uma senha forte protege sua identidade digital.",

"Compartilhar conhecimento é melhor do que compartilhar fake news.",

"Nem tudo que viraliza merece ser divulgado.",

"A ética começa nas pequenas atitudes.",

"O cyberbullying deixa marcas reais.",

"Privacidade é um direito de todos.",

"Cada clique representa uma escolha.",

"Quem utiliza tecnologia com responsabilidade transforma o mundo.",

"O respeito nas redes sociais constrói amizades saudáveis.",

"A inteligência artificial deve ser usada com consciência.",

"Nem toda imagem deve ser compartilhada.",

"Você gostaria que publicassem isso sobre você?",

"Pense duas vezes antes de comentar.",

"Na internet também existem direitos e deveres.",

"A tecnologia aproxima quando existe empatia.",

"Seu comportamento digital constrói sua reputação.",

"Ser cidadão digital é agir com responsabilidade."

];

let lastReflection = -1;


/*=========================================================
        NOVA REFLEXÃO
=========================================================*/

btnNewQuote.addEventListener("click",()=>{

let random;

do{

random=Math.floor(

Math.random()*reflections.length

);

}while(random===lastReflection);

lastReflection=random;

quoteDisplay.style.opacity=0;

setTimeout(()=>{

quoteDisplay.innerHTML=

`"${reflections[random]}"`;

quoteDisplay.style.opacity=1;

},250);

});


/*=========================================================
        CONTADORES
=========================================================*/

const counters=[

{

id:"contador1",

value:5400000000,

suffix:"+"

},

{

id:"contador2",

value:350000000,

suffix:"+"

},

{

id:"contador3",

value:1000000,

suffix:"+"

},

{

id:"contador4",

value:100,

suffix:"%"

}

];



function animateCounter(

element,

target,

suffix

){

let current=0;

const increment=

target/120;

const timer=

setInterval(()=>{

current+=increment;

if(current>=target){

current=target;

clearInterval(timer);

}

element.innerHTML=

Math.floor(current).toLocaleString("pt-BR")

+suffix;

},20);

}



/*=========================================================
        OBSERVER
=========================================================*/

const observer=

new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const id=

entry.target.id;

const counter=

counters.find(

c=>c.id===id

);

if(counter){

animateCounter(

entry.target,

counter.value,

counter.suffix

);

observer.unobserve(entry.target);

}

}

});

},

{

threshold:.6

}

);



counters.forEach(counter=>{

const el=

document.getElementById(counter.id);

if(el){

observer.observe(el);

}

});


/*=========================================================
        ANIMAÇÃO DOS CARDS
=========================================================*/

const cards=

document.querySelectorAll(

".card"

);

cards.forEach(card=>{

card.addEventListener(

"mouseenter",

()=>{

card.style.transform=

"translateY(-12px) scale(1.02)";

}

);

card.addEventListener(

"mouseleave",

()=>{

card.style.transform="";

}

);

});


/*=========================================================
        EFEITO DE DIGITAÇÃO
=========================================================*/

function typeWriter(text){

quoteDisplay.innerHTML="";

let i=0;

const timer=

setInterval(()=>{

quoteDisplay.innerHTML+=

text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

}

},25);

}

btnNewQuote.addEventListener(

"dblclick",

()=>{

const random=

Math.floor(

Math.random()*

reflections.length

);

typeWriter(

reflections[random]

);

}

);
/*=========================================================
                ETAPA 3C
            QUIZ INTERATIVO
=========================================================*/


/*=========================================================
            BANCO DE QUESTÕES
=========================================================*/

const questions = [

{
question:"1. O que significa Ética Digital?",

options:[
"Usar computadores rapidamente.",
"Conjunto de atitudes responsáveis no ambiente digital.",
"Utilizar apenas redes sociais.",
"Ter muitos seguidores."
],

answer:1

},

{
question:"2. O que é Fake News?",

options:[
"Notícia esportiva.",
"Mensagem de aniversário.",
"Informação falsa divulgada como verdadeira.",
"Notícia científica."
],

answer:2

},

{
question:"3. Uma senha segura deve possuir:",

options:[
"Apenas números.",
"Apenas letras.",
"Letras, números e símbolos.",
"Apenas nome e aniversário."
],

answer:2

},

{
question:"4. Cyberbullying é:",

options:[
"Uma rede social.",
"Violência praticada pela internet.",
"Um antivírus.",
"Um aplicativo."

],

answer:1

},

{
question:"5. Antes de compartilhar uma notícia devemos:",

options:[
"Compartilhar imediatamente.",
"Verificar se ela é verdadeira.",
"Enviar para todos os grupos.",
"Salvar apenas."

],

answer:1

},

{
question:"6. Pegada Digital significa:",

options:[
"Rastros deixados pelas ações na internet.",
"Tipo de computador.",
"Programa antivírus.",
"Aplicativo de localização."

],

answer:0

},

{
question:"7. Respeitar direitos autorais significa:",

options:[
"Copiar qualquer conteúdo.",
"Publicar sem citar a fonte.",
"Valorizar e citar o autor.",
"Modificar textos de outras pessoas."

],

answer:2

},

{
question:"8. A melhor atitude nas redes sociais é:",

options:[
"Responder com agressividade.",
"Compartilhar tudo.",
"Praticar respeito e empatia.",
"Ignorar qualquer regra."

],

answer:2

},

{
question:"9. A autenticação em dois fatores serve para:",

options:[
"Melhorar a segurança da conta.",
"Trocar a senha automaticamente.",
"Instalar aplicativos.",
"Aumentar a internet."

],

answer:0

},

{
question:"10. Um cidadão digital responsável:",

options:[
"Age com ética e responsabilidade.",
"Compartilha fake news.",
"Ofende pessoas.",
"Invade contas."

],

answer:0

}

];


/*=========================================================
                VARIÁVEIS
=========================================================*/

const quizContainer =
document.getElementById("quiz-container");

const progressBar =
document.getElementById("progress-bar");

const progressText =
document.getElementById("progress-text");

const quizResult =
document.getElementById("quiz-result");

const scoreElement =
document.getElementById("score");

const percentageElement =
document.getElementById("percentage");

const performanceElement =
document.getElementById("performance-message");

let currentQuestion = 0;

let score = 0;


/*=========================================================
            EXIBIR QUESTÃO
=========================================================*/

function showQuestion(){

const q = questions[currentQuestion];

progressBar.style.width =
`${(currentQuestion/questions.length)*100}%`;

progressText.innerHTML =
`Pergunta ${currentQuestion+1} de ${questions.length}`;

quizContainer.innerHTML = `

<div class="quiz-card">

<h2 class="quiz-question">

${q.question}

</h2>

<div class="quiz-options">

${q.options.map((option,index)=>`

<button
class="quiz-option"
data-index="${index}">

${option}

</button>

`).join("")}

</div>

</div>

`;

document
.querySelectorAll(".quiz-option")
.forEach(button=>{

button.addEventListener(

"click",

checkAnswer

);

});

}


/*=========================================================
            VERIFICAR RESPOSTA
=========================================================*/

function checkAnswer(event){

const selected =
Number(event.target.dataset.index);

const correct =
questions[currentQuestion].answer;

const buttons =
document.querySelectorAll(".quiz-option");

buttons.forEach(btn=>{

btn.disabled=true;

});

buttons[correct]
.classList.add("correct");

if(selected===correct){

score++;

}else{

buttons[selected]
.classList.add("incorrect");

}

setTimeout(()=>{

currentQuestion++;

if(currentQuestion<questions.length){

showQuestion();

}else{

showResult();

}

},1200);

}


/*=========================================================
            INICIAR QUIZ
=========================================================*/

showQuestion();
/*=========================================================
                ETAPA 3D
      RESULTADO FINAL E REINICIAR QUIZ
=========================================================*/

/*=========================================================
            EXIBIR RESULTADO
=========================================================*/

function showResult(){

    quizContainer.classList.add("hidden");
    document.querySelector(".quiz-progress").classList.add("hidden");

    quizResult.classList.remove("hidden");

    progressBar.style.width="100%";

    scoreElement.innerHTML=`${score} / ${questions.length}`;

    const percentage=
        Math.round((score/questions.length)*100);

    percentageElement.innerHTML=`${percentage}%`;

    let medal="🥉";
    let message="Continue estudando!";

    if(percentage>=90){

        medal="🥇";
        message="Excelente! Você domina muito bem os conceitos de Ética Digital.";

    }

    else if(percentage>=70){

        medal="🥈";
        message="Muito bom! Você possui bons conhecimentos sobre cidadania digital.";

    }

    else if(percentage>=50){

        medal="🥉";
        message="Bom trabalho! Revise alguns conteúdos para melhorar ainda mais.";

    }

    performanceElement.innerHTML=
    `${medal}<br><br>${message}`;

    saveBestScore(percentage);

    if(percentage===100){

        launchConfetti();

    }

}


/*=========================================================
        MELHOR PONTUAÇÃO
=========================================================*/

function saveBestScore(scoreValue){

    const best=
    Number(localStorage.getItem("bestScore"))||0;

    if(scoreValue>best){

        localStorage.setItem(

            "bestScore",

            scoreValue

        );

    }

}


/*=========================================================
            REINICIAR QUIZ
=========================================================*/

const restartButton=
document.getElementById("btn-restart");

restartButton.addEventListener("click",()=>{

    currentQuestion=0;

    score=0;

    quizResult.classList.add("hidden");

    quizContainer.classList.remove("hidden");

    document
    .querySelector(".quiz-progress")
    .classList.remove("hidden");

    progressBar.style.width="0%";

    showQuestion();

});


/*=========================================================
            CONFETES
=========================================================*/

function launchConfetti(){

    for(let i=0;i<150;i++){

        createConfetti();

    }

}

function createConfetti(){

    const confetti=
    document.createElement("div");

    confetti.className="confetti";

    confetti.style.left=
    Math.random()*100+"vw";

    confetti.style.animationDuration=
    (Math.random()*3+2)+"s";

    confetti.style.backgroundColor=

    [

    "#2563eb",

    "#06b6d4",

    "#22c55e",

    "#facc15",

    "#ec4899",

    "#f97316"

    ][Math.floor(Math.random()*6)];

    document.body.appendChild(confetti);

    setTimeout(()=>{

        confetti.remove();

    },5000);

}


/*=========================================================
            TECLADO
=========================================================*/

document.addEventListener("keydown",(event)=>{

    if(event.key==="Escape"){

        window.speechSynthesis.cancel();

        menuAccessibility.classList.add("hidden");

    }

});


/*=========================================================
        FINAL DO DOMCONTENTLOADED
=========================================================*/

});
