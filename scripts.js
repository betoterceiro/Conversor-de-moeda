const convertButton = document.querySelector(".btn");
const selectMoeda = document.querySelector(".select-moeda")








async function convertValues() {

    const inputConvertvalue = document.querySelector(".input-value").value
    const valorAconverter = document.querySelector(".valor-convertido")
    const convertido = document.querySelector(".paragrafo-valor")


    const data = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL").then(response => response.json())


    const dolar = data.USDBRL.high
    const euro = data.EURBRL.high







    if (selectMoeda.value == "dolar") {
        convertido.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputConvertvalue / dolar)

    }

    if (selectMoeda.value == "euro") {
        convertido.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputConvertvalue / euro)


    }



    valorAconverter.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputConvertvalue)






}



function alterarMoeda() {
    const idMoeda = document.getElementById("moeda")
    const moedaImg = document.querySelector(".moeda-img")


    if (selectMoeda.value == "dolar") {

        idMoeda.innerHTML = "Dólar americano"
        moedaImg.src = "./assets/dolar.png"
    }

    if (selectMoeda.value == "euro") {
        idMoeda.innerHTML = "Euro"
        moedaImg.src = "./assets/euro.png"
    }




    convertValues()

}


selectMoeda.addEventListener("change", alterarMoeda)
convertButton.addEventListener("click", convertValues)