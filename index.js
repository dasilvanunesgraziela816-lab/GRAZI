const Paciente = require('./models/Paciente')

let resposta = document.getElementById('resposta')

let progPrincipal = document.getElementById('progPrincipal')

progPrincipal.addEventListener('click', ()=>{

    let nome = document.getElementById('nome').value
    let peso = Number(document.getElementById('peso').value)
    let altura = Number(document.getElementById('altura').value)
    let circCintura = Number(document.getElementById('circCintura').value)
    let circQuadril = Number(document.getElementById('circQuadril').value)
    let genero = document.getElementById('genero').value

    console.log(`Nome: ${nome}`)
    console.log(`Peso: ${peso}`)
    console.log(`Genero: ${genero}`)

    let pac1 = new Paciente(nome,peso,altura, circCintura, circQuadril, genero)

    console.log(pac1)

    let imc = pac1.calcularIMC()
    let classificarIMC = pac1.classificarIMC()
    let rcq = pac1.calcularRCQ
    let classificarRCQ = pac1.classificarRCQ

    resposta.innerHTML = ``
    resposta.innerHTML += `O IMC do ${pac1.nome} é ${imc.toFixed(2)}`
    resposta.innerHTML += `A sua classificação do IMC é ${classificarIMC}`

    resposta.innerHTML += `O RCQ do ${pac1.nome} é ${rcq.toFixed(2)}`
    resposta.innerHTML += `A sua classificação do RCQ é ${classificarRCQ}`

    resposta.style.fontSize = '2.5rem'
})