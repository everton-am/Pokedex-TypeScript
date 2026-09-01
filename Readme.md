# Pokédex TypeScript Lite

## Sobre o projeto
O Pokédex TypeScript Lite é uma aplicação simples em Node.js
com TypeScript que consulta dados de Pokémon na PokeAPI e organiza
 alguns resultados em um catálogo local durante a execução do programa.

## Objetivo

Praticar os principais conceitos do Módulo 01:

- Node.js;
- JavaScript no back-end;
- TypeScript;
- interfaces;
- funções tipadas;
- arrays;
- objetos;
- JSON;
- métodos de array;
- classes;
- async/await;
- fetch;
- tratamento de erros;
- GitHub;
- GitFlow;
- Kanban.

## Tecnologias utilizadas

- Node.js
- TypeScript
- TSX
- PokeAPI
- Git
- GitHub

## Pré-requisitos
- Node.js
- npm
- Git

## Como Instalar e Executar

1. Clone o repositório:

git https://github.com/everton-am/Pokedex-TypeScript.git

Acesse a pasta do projeto:

cd pokedex-typescript-lite

Instale as dependências:

npm install
Como executar
Execute o projeto em ambiente de desenvolvimento:

npm run dev
Estrutura do projeto
pokedex-typescript-lite@1.0.0

│

├── src/

│   ├── main.ts
│   ├── types.ts
│   ├── pokeApi.ts
│   └── catalogo.ts
│

├── package.json
├── tsconfig.json
└── README.md

Funcionalidades

- Buscar Pokémon por nome ou ID
- Tratar erro de Pokémon inexistente
- Transformar resposta da API em objeto simplificado
- Adicionar Pokémon ao catálogo local
- Impedir Pokémon duplicado
- Listar catálogo
- Remover Pokémon por ID
- Exibir mensagens no terminal
- Exemplos de execução
- Busca válida

Entrada testada:

pikachu

Saída obtida:

[OK] Pokémon encontrado: pikachu

#25 - pikachu | Tipos: electric | Altura: 4 | Peso: 60

Busca inválida
Entrada testada:

pokemon-inexistente

Saída obtida:

[ERRO] Pokémon não encontrado.
Duplicidade

Entrada testada:

adicionar pikachu duas vezes

Saída obtida:

[AVISO] pikachu já está no catálogo.
Remoção

Entrada testada:

remover ID 25

Saída obtida:
[OK] Pokémon removido do catálogo.

Conceitos aplicados

TypeScript
Tipagem estática em parâmetros, retornos de funções assíncronas, e estruturas de dados.

Interface PokemonResumo
Mapear a resposta para modelar os dados.

Fetch e async/await
Requisições HTTP para consulta a PokeAPI.

Tratamento de erros
Bloco e checagem de resposta.ok para tratar códigos HTTP 404.

Métodos de array
map: Extração dos nomes dos tipos do Pokémon.

some: Validação de existência prévia por ID antes da adição/remoção.

filter: Remoção imutável do Pokémon do catálogo.

forEach: Exibição formatada do catálogo no terminal.

Classe CatalogoPokemon
adicionar, listar e remover.

Organização do Kanban

Link do Kanban:

https://trello.com/invite/b/6a9614ec604ede077757d52f/ATTI6e8ec60ea11be8b19dc6c30c6df84f05D1E05BD2/pokedex-typescript-lite-kanban

Branches utilizadas

- main
- develop
- feat/pokedex
- docs/readme

Melhorias futuras

- Criar menu interativo no terminal
- Salvar catálogo em arquivo JSON
- Exibir HP, ataque e defesa
- Criar filtros por tipo de Pokémon
- Criar uma API própria com Express
