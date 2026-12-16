# Gerador de Lorem Ipsum

Um gerador de texto Lorem Ipsum simples, feito com **HTML, CSS e JavaScript puro**. Informe quantos parágrafos você precisa, clique em **Gerar** e o texto aparece na tela.

## Funcionalidades

- Geração de 1 a 50 parágrafos de Lorem Ipsum
- Validação do número digitado
- Interface limpa e responsiva
- Sem necessidade de instalação ou build: a biblioteca é carregada via CDN

## Tecnologias

- HTML5
- CSS3
- JavaScript (ES Modules)
- [lorem-ipsum](https://www.npmjs.com/package/lorem-ipsum), biblioteca que gera o texto

## Estrutura do projeto

```
.
├── index.html   # Estrutura da página
├── style.css    # Estilos
├── script.js    # Lógica de geração do texto
└── README.md
```

## Como executar

Como o projeto usa `type="module"`, ele **não funciona abrindo o `index.html` diretamente** no navegador (`file://`). É necessário usar um servidor local.

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
   cd NOME-DO-REPOSITORIO
   ```
2. Inicie um servidor local, por exemplo:
   - **VS Code:** instale a extensão *Live Server*, clique com o botão direito em `index.html` e escolha *Open with Live Server*; ou
   - **Terminal:**
     ```bash
     npx serve
     ```
3. Abra o endereço indicado no navegador (geralmente `http://localhost:3000` ou `http://127.0.0.1:5500`).

## Como usar

1. Digite o número de parágrafos desejado (de 1 a 50).
2. Clique em **Gerar**.
3. O texto será exibido logo abaixo, e você pode copiá-lo.

## Como funciona

O `script.js` importa a função `loremIpsum` da biblioteca e a chama com as opções abaixo:

```js
loremIpsum({
    count: quantidade,
    units: "paragraphs",
    format: "html"
});
```

O resultado vem em HTML, com cada parágrafo dentro de uma tag `<p>`, e é inserido na `div#resultado`.

## Possíveis melhorias

- Botão para copiar o texto gerado
- Opção de gerar por palavras ou frases
- Alternar entre formato texto puro e HTML
- Tema escuro

## Autor

Desenvolvido por **Marcos**.
