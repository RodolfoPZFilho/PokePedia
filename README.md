# PokéPedia

PokéPedia é uma aplicação React criada com Vite para consulta de Pokémon usando dados reais da [PokéAPI](https://pokeapi.co/). O projeto foi estruturado para entrega acadêmica, com rotas dinâmicas, busca, filtro por tipo, página de detalhes, estados de carregamento, erro e vazio, além de um tema escuro inspirado no universo Pokémon.

## Link da Aplicação

- URL local: `http://localhost:5173`
- URL para compartilhar na mesma rede: `http://192.168.100.140:5174`
- URL de deploy via GitHub Pages após publicar o repositório: `https://rodolfopzfilho.github.io/PokePedia/`

O projeto já possui workflow em `.github/workflows/deploy.yml`. Após subir para o GitHub, ative GitHub Pages usando GitHub Actions em `Settings > Pages`.

## Funcionalidades

- Listagem dos 151 Pokémon da primeira geração.
- Exibição de imagem oficial, nome, número e tipos.
- Busca por nome.
- Filtro por tipo.
- Página de detalhes com rota dinâmica.
- Detalhes com imagem oficial, tipos, habilidades, altura, peso e estatísticas base.
- Tema dark com efeitos de glow e cores inspiradas nos tipos dos Pokémon.
- Tela de detalhes com paleta dinâmica conforme o Pokémon selecionado.
- Estados de loading, erro e lista vazia.
- Layout responsivo.

## Tecnologias Utilizadas

- React
- Vite
- JavaScript
- React Router DOM
- Axios
- CSS puro organizado
- GitHub Actions para deploy no GitHub Pages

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

Depois acesse:

```text
http://localhost:5173
```

Para testar em outro dispositivo da mesma rede:

```bash
npm run dev -- --host 0.0.0.0
```

## Como Gerar Build

```bash
npm run build
```

## Estrutura de Pastas

```text
PokePedia/
├── .github/
│   └── workflows/
├── docs/
│   └── prints/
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
├── package-lock.json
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
    Components --> Theme[pokemonTheme.js]
```

## Prints

Espaço reservado para prints da aplicação:

- Tela inicial/listagem: `docs/prints/home.png`
- Página de detalhes: `docs/prints/detalhes.png`
- Estado de busca/filtro: `docs/prints/filtros.png`

## Preparação para GitHub

O projeto possui `.gitignore` adequado para evitar o versionamento de `node_modules`, `dist`, arquivos locais de ambiente e arquivos temporários de IDE/sistema.

Sugestão de publicação:

```bash
git remote add origin https://github.com/RodolfoPZFilho/PokePedia.git
git push -u origin master
```

Depois, no GitHub, habilite o deploy por GitHub Actions em `Settings > Pages`.
