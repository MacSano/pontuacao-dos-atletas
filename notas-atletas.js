let atletas = [
    {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

function calcularNotas(aletas){
    for (let i = 0; i < atletas.length; i++){
        let nomeAtleta = atletas[i].nome;
        let notas = atletas[i].notas;

        // ordenando as notas de forma crescente:
        let notasCrescente = notas.sort((a, b) => a - b);

        // removendo a menor nota e a maior nota conforme as notas crescentes:
        let notasValidas = notasCrescente.slice(1, 4);

        // calculando a media das notas válidas:
        let soma = 0;
        notasValidas.forEach(function(nota){
            soma += nota;
        });
        let media = soma / notasValidas.length;

       // Exibindo resultados
       console.log(`Atleta: ${nomeAtleta}`);
       console.log(`Notas obtidas: ${notas.join(", ")}`);
       console.log(`Média Válida: ${media}`);
       console.log(); 
    }
}

//Executando a função
calcularNotas(atletas)