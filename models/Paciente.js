class Paciente{

    constructor(nome, peso, altura, circCintura, circQuadril, genero){

        this.nome = nome;
        this.peso = peso;
        this.altura = altura;
        this.circCintura = circCintura;
        this.circQuadril = circQuadril;
        this.genero = genero;

    }


calcularIMC(){
    
    return this.peso / (this.altura * this.altura)
}

calcularRCQ(){

    let rcq = 0.0

    rcq = this.circCintura / this.circQuadril
    return rcq
    
}

classificarIMC(){

    let imc = this.calcularIMC()

    if(imc < 0.0){
        return 'Valor inválido! Tente novamente!'
    }else if(imc >= 0.0 && imc < 18.5){
        return 'Magreza'
    }else if(imc >= 18.5 && imc < 25.0){
        return 'Normal'
    }else if(imc >= 25.0 && imc < 30.0){
        return 'Sobrepeso'
    }else if(imc >= 30.0 && imc < 40.0){
        return 'Obesidade'
    }else if(imc > 40.0){
        return 'Obesidade Grave'
    }else{
        return 'Dados inválidos! Digite novamente!'
    }
}

classificarRCQ(){
    let rcq = this.calcularRCQ()

    if(this.genero === 'M'){
        if(rcq < 0.90){
            return 'Risco Baixo'
        }else if(rcq >= 0.90 && rcq <= 1.0){
            return 'Risco Moderado'
        }else if( rcq > 1.0){
            return 'Risco Alto'
        }
    }else if(this.genero === 'F'){
        if(rcq < 0.80){
            return 'Risco Baixo'
        }else if(rcq >= 0.80 && rcq <= 0.85){
            return 'Risco Moderado'
        }else if( rcq > 0.85){
            return 'Risco Alto'
        }
    }
}

}

module.exports = Paciente