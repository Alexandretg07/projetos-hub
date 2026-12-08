# Portfólio de TI — Thiago Alexandre

Portfólio com seis projetos de Desenvolvimento de Interface, busca por palavra-chave, filtro por categoria e contador de resultados.

## Publicar no GitHub Pages

1. Extraia este ZIP.
2. Abra o repositório `projetos-hub` no GitHub.
3. Coloque o arquivo `index.html`, a pasta `versao-bootstrap-vue` e este `README.md` diretamente na raiz do repositório (junto das pastas dos demais trabalhos, se elas já estiverem lá).
4. Faça commit e push das alterações.
5. No GitHub, abra **Settings → Pages**.
6. Em **Build and deployment**, selecione **Deploy from a branch**.
7. Escolha a branch `main` e a pasta `/(root)`, depois clique em **Save**.
8. Aguarde o GitHub concluir a publicação. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

**Importante:** o `index.html` principal precisa ficar diretamente na raiz do repositório. Não deixe o arquivo dentro de `05-projeto-final/`, pois nesse caso o GitHub Pages não o encontrará como página inicial.

## Versões disponíveis

- `index.html`: versão HTML + CSS + JavaScript. Funciona sem bibliotecas externas e pode ser aberta diretamente no navegador.
- `versao-bootstrap-vue/index.html`: versão alternativa com Bootstrap 5 e Vue 3. Precisa de internet para carregar as bibliotecas pelo CDN.

A versão principal é a recomendada para publicar e apresentar.

## Funcionalidades testáveis

- Ao abrir: seis projetos.
- Buscar `javascript`: quatro projetos.
- Buscar `bootstrap` e selecionar `Web`: um projeto.
- Buscar `recuperacao` e selecionar `Web`: um projeto (a busca ignora acentos e maiúsculas).
- Buscar `recuperacao` e selecionar `JavaScript`: nenhum projeto.
- Buscar `spotify` e selecionar `Web`: nenhum projeto.
- Clicar em **Limpar filtros**: volta a exibir os seis projetos.

## Estrutura

```text
/
├── index.html
├── README.md
├── .nojekyll
└── versao-bootstrap-vue/
    └── index.html
```
