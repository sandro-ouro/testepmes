 
/* localStorage.setItem("permisao",'questoespmes2026'); */
var entrar= localStorage.getItem("acessopmes");
var podePrin = localStorage.getItem("permisao");  



if( entrar && podePrin ){
    console.log('entrou no if')
}else{
        window.location.href='index.html';
    console.log('entrou no else')

}
/*if(localStorage.getItem("acessopmes") === "questoepmes2026"){
      
}else{
    window.location.href='index.html';

}*/

/*function ativa(){
window.location.href='index.html';

}*/