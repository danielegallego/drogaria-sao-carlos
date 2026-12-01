# Drogaria São Carlos — redesign acessível (protótipo acadêmico)

Projeto final de SCC0580 — Acessibilidade em Sistemas Computacionais (ICMC/USP).
Redesign do fluxo de compra de remédio de uso contínuo, a partir da análise do site da
Drogaria São Paulo, voltado a pessoas autistas e pessoas idosas. Marca, preços e contatos são fictícios; o nome não tem relação com farmácias reais de mesmo nome.

## Publicar no GitHub Pages

1. Crie um repositório público no GitHub e envie **todo o conteúdo desta pasta** para a raiz dele
   (o `index.html` precisa ficar na raiz).
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Depois de 1 ou 2 minutos, o link aparece no topo da mesma tela (`https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`).

O site é só HTML, CSS e JavaScript, sem etapa de build. VLibras e a busca de CEP (ViaCEP) precisam de internet.

## Caminho feliz (fluxo completo)

Início → busca, menu Categorias ou departamento com filtros → página do remédio → **1. Carrinho** → **2. Receita** → **3. Entrega**
→ **4. Pagamento** → **5. Revisão** → Pedido confirmado.

Dados para testar:

- CPF válido de exemplo: `123.456.789-09`
- CEP: `13560-970` (São Carlos/SP)
- Receita: qualquer imagem JPG/PNG ou PDF com até 10 MB (o arquivo não sai do navegador)

## Estrutura

| Pasta/arquivo | Conteúdo |
|---|---|
| `*.html` | 28 páginas (início, busca e departamentos, 18 produtos, 5 etapas, confirmação, ajuda, entrar) |
| `css/estilo.css` | Identidade visual, tema de alto contraste, níveis de tamanho de texto, responsividade |
| `js/app.js` | Barra de acessibilidade, componentes WAI-ARIA, carrinho, máscaras e validações |
| `js/dados.js` | Catálogo fictício |
| `img/` | Logotipo gerado por IA (Gemini, Google) e ilustrações vetoriais geradas por IA (Claude, Anthropic) |
| `fonts/` | Atkinson Hyperlegible (licença SIL OFL, em `fonts/LICENSE-OFL.txt`) |
