let nome = prompt("Digite seu nome");
console.log(nome);

let n1 = parseFloat(prompt("Digite uma nota"));
let n2 = parseFloat(prompt("Digite uma nota"));
let n3 = parseFloat(prompt("Digite uma nota"));
let media = (n1 + n2 + n3) / 3;
console.log (media)

if(media > 7){
    alert(`Parabéns ${nome} essa é sua média ${media}: você foi aprovado` );
} else{
    alert(`O aluno ${nome} tirou ${media} abaixo do desempenho: reprovado` );

}

