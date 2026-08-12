# Employee Dashboard

Aplicação web desenvolvida em React para consulta e análise de usuários fornecidos pela API pública [DummyJSON](https://dummyjson.com/docs/users).

O projeto possui uma tela de login sem autenticação real, um Dashboard com indicadores, gráficos, pesquisa, filtros, ordenação e paginação, além de uma página com os detalhes de cada usuário.

## Funcionalidades

- Login com validação de campos obrigatórios e redirecionamento para o Dashboard
- Consulta de todos os usuários da API DummyJSON
- Estados de carregamento e mensagem amigável em caso de erro
- Indicadores de total de usuários, homens, mulheres, média de idade, usuário mais velho e usuário mais jovem
- Tabela com foto, dados pessoais, contato, empresa e localização
- Pesquisa por nome, sobrenome, e-mail ou empresa
- Filtros simultâneos por gênero, intervalo de idade, empresa e estado
- Ordenação crescente e decrescente por nome, idade, empresa ou cidade
- Paginação da tabela com dez usuários por página
- Gráficos de usuários por gênero, usuários por empresa e média de idade por gênero
- Página de detalhes acessível ao selecionar uma linha da tabela
- Exibição de dados pessoais, contato, endereço, empresa e dados bancários
- Número do cartão mascarado, mantendo visíveis somente os quatro últimos dígitos
- Layout responsivo para desktop, tablet e celular

## Tecnologias utilizadas

- React
- Vite
- React Router
- Recharts
- Fetch API
- CSS
- ESLint

## Como executar localmente

### Pré-requisitos

- Node.js 20 a partir da versão `20.19`, ou Node.js 22+ a partir da versão `22.12`
- npm
- Git

### Instalação

Clone o repositório:

```bash
git clone https://github.com/aglisonnn/employee-dashboard-react.git
```

Entre na pasta do projeto:

```bash
cd employee-dashboard-react
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra no navegador o endereço exibido pelo Vite, normalmente:

```text
http://localhost:5173
```

Na tela inicial, informe um e-mail válido e uma senha não vazia. O desafio não exige autenticação real, portanto os dados são usados somente para validar o preenchimento e liberar o acesso ao Dashboard.

## Scripts disponíveis

```bash
npm run dev
```

Executa o projeto em modo de desenvolvimento.

```bash
npm run lint
```

Analisa o código com ESLint.

```bash
npm run build
```

Gera a versão de produção na pasta `dist`.

```bash
npm run preview
```

Executa localmente uma prévia da versão de produção, após o build.

## Decisões técnicas

### Vite como ferramenta de desenvolvimento

O Vite foi escolhido para criar e executar o projeto por oferecer configuração inicial simples, servidor de desenvolvimento rápido e processo de build integrado. A escolha não altera os requisitos funcionais da aplicação e permite concentrar o desenvolvimento nos componentes React.

### Estado local e dados derivados

Os estados do React armazenam apenas informações que mudam durante a interação, como usuários recebidos, carregamento, erro, pesquisa, filtros, ordenação e página atual. Indicadores e listas exibidas são calculados a partir desses estados com `filter`, `reduce`, `sort` e `slice`, evitando duplicar informações no estado.

### Requisições isoladas em um serviço

O acesso ao DummyJSON foi concentrado em `src/services/api.js`. O serviço verifica `response.ok`, transforma as respostas em JSON e permite que as páginas tratem carregamento, sucesso e erro de forma separadamente.

São utilizados os endpoints:

- `GET https://dummyjson.com/users?limit=0`
- `GET https://dummyjson.com/users/:id`

### Pesquisa, filtros e ordenação no cliente

Todos os usuários são carregados uma vez e manipulados no navegador, sem novas requisições para cada interação. A pesquisa ignora diferenças entre letras maiúsculas e minúsculas. Os filtros podem ser combinados, e a ordenação utiliza uma cópia do array para não modificar os dados originais.

### Paginação no cliente

A paginação limita a tabela a dez registros por página. Quando um controle de pesquisa, filtro ou ordenação muda, a página atual volta para a primeira, evitando uma página vazia depois da redução dos resultados.

### Rotas e detalhes do usuário

O React Router controla as rotas `/`, `/dashboard` e `/users/:id`. As linhas da tabela podem ser utilizadas com mouse ou teclado para abrir a rota dinâmica do usuário. A página de detalhes realiza uma consulta individual usando o ID presente na URL.

### Componentes e organização

O código foi separado por responsabilidade:

```text
src/
├── components/   # Componentes reutilizáveis e gráficos (recharts)
├── pages/        # Login, Dashboard e detalhes do usuário
├── services/     # Comunicação com a API
└── utils/        # Funções puras de formatação e preparação de dados
```

### Gráficos

O Recharts foi utilizado por sua integração direta com componentes React. As transformações dos dados foram separadas em `src/utils/chartData.js`, enquanto a apresentação ficou em `src/components/GraficosUsuarios.jsx`. O gráfico de empresas possui rolagem horizontal para exibir todas as empresas sem comprimir as barras e preencher espaço desnecessário.

### Responsividade

Os layouts utilizam CSS Grid, limites de largura e media queries. Em telas menores, cards e gráficos são empilhados, enquanto a tabela mantém rolagem horizontal para preservar a legibilidade das colunas.

### Referência visual do Login

A tela de Login foi inspirada no componente [Form by alexruix](https://uiverse.io/alexruix/fat-cobra-72), publicado no Uiverse sob licença MIT. O visual foi adaptado para utilizar a paleta de cores do Dashboard, preservando a estrutura, a validação e a navegação desenvolvidas no projeto.

## Screenshots

![Tela de Login vazia](docs/screenshots/LoginVazio.jpeg)

![Tela de Login preenchida](docs/screenshots/LoginPreenchido.jpeg)

![Dashboard](docs/screenshots/listaUsers.jpeg)

![Detalhes do usuário](docs/screenshots/detalhes.jpeg)

![Gráfico barra e filtros](docs/screenshots/FiltrosGraficoBarra.jpeg)

![Título e Gráfico pizza](docs/screenshots/TituloGraficoPizza.jpeg)

## API

Os dados utilizados pertencem à API pública [DummyJSON Users](https://dummyjson.com/docs/users). A disponibilidade e o conteúdo das respostas dependem desse serviço externo.
