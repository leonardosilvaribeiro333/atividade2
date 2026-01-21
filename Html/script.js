const botao = document.getElementById('btn');
const localadd = document.getElementById('Inscricao');

botao.addEventListener('click',function (){
    const Nome = document.getElementById('Nome').value;
    const DatadeNascimento = document.getElementById('DatadeNascimento').value;

    const atual = new Date();
    const digitada = new Date(DatadeNascimento);
    
    const novop = document.createElement('p');

    const ano = atual.getFullYear();
    const anodigitada = digitada.getFullYear();

    let idade = ano - anodigitada;

    if (idade > 17){
        novop.classList.add('lista')
    }
    else{
        novop.classList.add('naolista')
    }

    novop.textContent = ' membro ' + Nome + ' adicionados a lista ';
    localadd.appendChild(novop);


})







