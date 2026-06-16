
const btn = document.querySelector("#send"); 
    localStorage.setItem("permisao",'questoespmes2026');

var verificacao = localStorage.getItem("acessopmes")
var podeentrar = "questoespmes2026";

if(verificacao===podeentrar){

        ativa();
}
console.log(verificacao + 'verificando <br> teste pos if' );



btn.addEventListener("click",function(){

   
    const name =document.querySelector("#name")

    const value = name.value;
    console.log(value)
    localStorage.setItem("acessopmes",value); 
    
    veri = value;
    console.log(veri + 'verificando' );
    if(verificacao===podeentrar){

        ativa();
}
        
});


 function ativa(){

   window.location.href='telainicial.html';
 
}

