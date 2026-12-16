import { loremIpsum } from "https://esm.sh/lorem-ipsum@2.0.8";
const botao = document.getElementById('gerar');
const texto = document.getElementById('resultado');
const input = document.getElementById('paragrafos');

function gerarLoremIpsum() {
    const quantidade = parseInt(input.value, 10);

    if(!quantidade || quantidade < 1 ) {
        texto.innerHTML = '<p>Por favor, insira um número válido de parágrafos.</p>';
        return;
    }

    texto.innerHTML = loremIpsum({ 
        count: Math.min(quantidade, 50), 
        units: "paragraphs", 
        format: "html"
    }); 
}

botao.addEventListener('click', gerarLoremIpsum);
