# PokéPedia

PokéPedia é uma aplicação React criada com Vite para consulta de Pokémon usando dados reais da [PokéAPI](https://pokeapi.co/). O projeto foi estruturado para entrega acadêmica, com rotas, busca, filtro por tipo, página de detalhes, estados de carregamento, erro e vazio.

## Funcionalidades

- Listagem dos 151 Pokémon da primeira geração.
- Exibição de imagem oficial, nome, número e tipos.
- Busca por nome.
- Filtro por tipo.
- Página de detalhes com rota dinâmica.
- Detalhes com imagem oficial, tipos, habilidades, altura, peso e estatísticas base.
- Estados de loading, erro e lista vazia.
- Layout responsivo.

## Tecnologias Utilizadas

- React
- Vite
- JavaScript
- React Router DOM
- Axios
- CSS puro organizado

## API Utilizada

- PokéAPI: https://pokeapi.co/

Endpoints principais:

- `GET /pokemon`
- `GET /pokemon/{name-or-id}`
- `GET /type`

## Como Instalar

```bash
npm install
```

## Como Rodar Localmente

```bash
npm run dev
```

Depois acesse o endereço exibido no terminal, normalmente:

```text
http://localhost:5173
```

## Como Gerar Build

```bash
npm run build
```

## Estrutura de Pastas

```text
PokePedia/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Arquitetura da Aplicação

```mermaid
flowchart TD
    User[Usuário] --> Router[React Router DOM]
    Router --> Home[Página Home]
    Router --> Details[Página de Detalhes]
    Home --> CatalogHook[usePokemonCatalog]
    Details --> DetailHook[usePokemonDetails]
    CatalogHook --> Service[pokeApi.js]
    DetailHook --> Service
    Service --> API[PokéAPI]
    Home --> Components[Componentes de UI]
    Details --> Components
```

## Prints

Adicione aqui os prints da aplicação após rodar localmente:

- Tela inicial/listagem: `docs/prints/home.png`
- Página de detalhes: `docs/prints/detalhes.png`
- Estado de busca/filtro: `docs/prints/filtros.png`

## Link de Deploy

Ainda não há deploy publicado.

## Preparação para GitHub

O projeto já possui `.gitignore` adequado para evitar o versionamento de `node_modules`, `dist`, arquivos locais de ambiente e arquivos temporários de IDE/sistema.
