# Projeto final — Portfólio de TI

Portfólio de **Thiago Alexandre** com seis projetos da disciplina. É possível buscar por palavra-chave, escolher uma categoria, conferir a contagem de resultados e limpar os filtros. A busca ignora maiúsculas e acentos.

## Vídeo de apresentação

[Assistir ao vídeo no YouTube](https://youtu.be/ET0MF7BJ6Wg?si=mFzhqa-GYFQKfL7V)

## Duas versões, mesma regra de busca

| Versão | Arquivo | Como funciona |
|---|---|---|
| HTML + CSS + JavaScript | [`index.html`](index.html) | Funciona offline. O evento chama `atualizarProjetos()`, que altera o DOM (`hidden` e `textContent`). Layout com CSS Grid e `@media`. |
| Bootstrap + Vue | [`versao-bootstrap-vue/index.html`](versao-bootstrap-vue/index.html) | Precisa de internet. `v-model` guarda a busca, a propriedade computada `projetosVisiveis` filtra a lista e `v-for` cria os cartões. Grade do Bootstrap (`row-cols-*`). |

## Testes

| Ação | Resultado esperado |
|---|---|
| Abrir a página | 6 projetos |
| Buscar `javascript` | 4 projetos |
| Buscar `bootstrap` e selecionar Web | 1 projeto, Calculadora de Média |
| Buscar `recuperacao` e selecionar Web | 1 projeto, Calculadora de Média |
| Buscar `recuperacao` e selecionar JavaScript | Nenhum projeto |
| Buscar `spotify` e selecionar Web | Nenhum projeto |
| Limpar filtros | 6 projetos |

## Responsividade

Uma coluna abaixo de 768 px, duas a partir de 768 px e três a partir de 992 px.

Os projetos exibidos estão nas pastas [01-html-css](../01-html-css/), [02-javascript](../02-javascript/), [03-ihc](../03-ihc/) e [04-frameworks-css](../04-frameworks-css/).
