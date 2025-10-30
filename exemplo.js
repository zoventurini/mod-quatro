function calcularIMC(){

    //Entrada
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);
    let classificacao = ["Magreza","Normal","Sobrepeso","Obesidade","Obesidade Grave"];

    //Processamento
    
    let valorIMC = peso / (altura * altura);
    console.log(valorIMC);

    //Saída
    document.getElementById("resultado").textContent = "IMC: " + valorIMC.toFixed(2);

    //Alerta para qual classificação
    if (valorIMC < 18.5){
        document.getElementById("resultado").textContent = "IMC: " + valorIMC.toFixed(2) + " Classificação: " + classificacao[0];
    } else if (valorIMC <= 24.9){
        document.getElementById("resultado").textContent = "IMC: " + valorIMC.toFixed(2) + " Classificação: " + classificacao[1];
    } else if (valorIMC <= 29.9){
        document.getElementById("resultado").textContent = "IMC: " + valorIMC.toFixed(2) + " Classificação: " + classificacao[2];
    } else if (valorIMC <= 39.9){
        document.getElementById("resultado").textContent = "IMC: " + valorIMC.toFixed(2) + " Classificação: " + classificacao[3];
    } else {
        document.getElementById("resultado").textContent = "IMC: " + valorIMC.toFixed(2) + " Classificação: " + classificacao[4];
    }
}

