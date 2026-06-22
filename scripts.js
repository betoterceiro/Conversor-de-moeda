const convertButton = document.querySelector(".btn");
const selectMoeda = document.querySelector(".select-moeda")
const primeiroSelectMoeda = document.querySelector(".primeiro-select-moeda")








function convertValues() {

    const inputConvertvalue = document.querySelector(".input-value").value
    const valorAconverter = document.querySelector(".valor-convertido")
    const convertido = document.querySelector(".paragrafo-valor")
    
    console.log(primeiroSelectMoeda.value)
    console.log(selectMoeda.value)
    
    const valorDolar = 5.10
    const valorEuro = 6.17
    const valorReal = 6.00

    if (primeiroSelectMoeda.value == "real") {
        valorAconverter.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BRL"
        }).format(inputConvertvalue)

    }

    if (primeiroSelectMoeda.value == "dolar") {
        valorAconverter.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputConvertvalue)

    }
    if (primeiroSelectMoeda.value == "euro") {
        valorAconverter.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputConvertvalue)

    }

    if (selectMoeda.value == "real")
    convertido.innerHTML = new Intl.NumberFormat("pt-br", {
            style: "currency",
            currency: "BRL"
        }).format(inputConvertvalue / valorReal)



    if (selectMoeda.value == "dolar") {
        convertido.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputConvertvalue / valorDolar)

    }

    if (selectMoeda.value == "euro") {
        convertido.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputConvertvalue / valorEuro)


    }

   

    






}

function alterarPrimeiroSelect() {
    const idCurrency = document.getElementById("currency")
    const imgMoeda = document.querySelector(".img-moeda")

    if(primeiroSelectMoeda.value == "real") {
        idCurrency.innerHTML = "Real"
        imgMoeda.src = "./assets/real.png"
    }

    if(primeiroSelectMoeda.value == "dolar") {
        idCurrency.innerHTML = "Dólar americano"
        imgMoeda.src = "./assets/dolar.png"
    }
    
    if(primeiroSelectMoeda.value == "euro") {
        idCurrency.innerHTML = "Euro"
        imgMoeda.src = "./assets/euro.png"
    }

    convertValues()

}

function alterarMoeda() {
    const idMoeda = document.getElementById("moeda")
    const moedaImg = document.querySelector(".moeda-img")

    if (selectMoeda.value == "real") {
        idMoeda.innerHTML = "Real"
        moedaImg.src = "./assets/real.png"
    }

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

primeiroSelectMoeda.addEventListener("change", alterarPrimeiroSelect)
selectMoeda.addEventListener("change", alterarMoeda)
convertButton.addEventListener("click", convertValues)