// variaveis 
let nomeDeHeroi = "Carlos"
let xp = 8364
let nivelDeExperiencia = "" 

// condição
if(xp <= 1000){
    nivelDeExperiencia = "Ferro"
} else if (xp >= 1001 && xp <=2000){
    nivelDeExperiencia ="Bronze"
}else if (xp >=2001 && xp <=5000 ){
    nivelDeExperiencia = "Prata"
}else if(xp >=5001 && xp<=7000){
    nivelDeExperiencia ="Ouro"
}else if ( xp>=7001 ** xp<=8000){
nivelDeExperiencia ="Platina"
}else if ( xp >=8001 && xp<=9000){
nivelDeExperiencia = "Ascendente"
}else if ( xp >=9001 && xp<=1000){
  nivelDeExperiencia = "Imortal"
}else if ( xp >=1001){
  nivelDeExperiencia = "Radiante"
}
// saida
console.log(" O nome do Heroi é "  + nomeDeHeroi +" e seu nivel é " + nivelDeExperiencia)