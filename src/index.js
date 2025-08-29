function CalcularRankeada(vitorias,derrotas) {
    // Calcula saldo
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    if(vitorias <10){
        nivel = "Ferro";
    } else if(vitorias >= 11 && vitorias <= 20){
        nivel = "Bronze";
    } else if(vitorias >= 21 && vitorias <= 50){
        nivel = "Prata";
    } else if(vitorias >= 51 && vitorias <= 80){
        nivel = "Ouro";
    } else if(vitorias >= 81 && vitorias <90){
        nivel = "Diamante";
    } else if(vitorias >= 91 && vitorias <= 99){
        nivel = "Lendário";
    } else{
        nivel = "Imortal";
    }
    console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`);
}
//exemplos de teste
CalcularRankeada(8,2) //  Ferro
CalcularRankeada(15,2) //  Bronze
CalcularRankeada(21,2)  //  Prata
CalcularRankeada(51,2) //  Ouro
CalcularRankeada(82,2) //  Diamante
CalcularRankeada(91,2) //  Lendário 
CalcularRankeada(100,0) // Imortal