# PokéDex Interativo

Um frontend moderno e profissional em React para explorar o mundo dos Pokémon de forma interativa, com animações fluidas, sistema de temas e interface responsiva.

## 🚀 Funcionalidades

### ✨ Principais Características
- **Busca Inteligente**: Pesquise Pokémon por nome ou número da Pokédex
- **Sprites Interativos**: Clique na imagem para alternar entre versões normal e shiny
- **Efeitos Visuais**: Animações de sparkles ao revelar versões shiny
- **Painel de Detalhes**: Informações completas com hover/movimento do mouse
- **Sistema de Temas**: Alternância entre modo escuro e claro
- **Tutorial Interativo**: Instruções de boas-vindas para novos usuários
- **Responsivo**: Funciona perfeitamente em desktop e mobile

### 📊 Informações Exibidas
- **Dados Básicos**: Nome, número da Pokédex, tipo(s)
- **Estatísticas**: HP, Attack, Defense, Sp. Attack, Sp. Defense, Speed
- **Habilidades**: Normais e ocultas
- **Sons**: Cries atuais e clássicos
- **Variações**: Sprites femininos quando disponíveis
- **Cores Dinâmicas**: Background baseado no tipo do Pokémon

### 🎨 Design e UX
- **Animações Fluidas**: Transições suaves com Framer Motion
- **Glassmorphism**: Efeitos de vidro e blur modernos
- **Micro-interações**: Hover states e feedback visual
- **Tipografia**: Hierarquia clara e legível
- **Cores dos Tipos**: Sistema fiel aos tipos Pokémon

## 🛠️ Tecnologias Utilizadas

- **React 18**: Framework principal
- **Vite**: Build tool e dev server
- **Tailwind CSS**: Estilização utilitária
- **Framer Motion**: Animações e transições
- **Lucide React**: Ícones modernos
- **PokéAPI**: Fonte de dados dos Pokémon

## 📦 Instalação e Uso

### Pré-requisitos
- Node.js 18+ 
- pnpm (recomendado) ou npm

### Instalação
```bash
# Clone o repositório
git clone <url-do-repositorio>
cd pokemon-frontend

# Instale as dependências
pnpm install

# Inicie o servidor de desenvolvimento
pnpm run dev

# Acesse http://localhost:5173
```

### Scripts Disponíveis
```bash
# Desenvolvimento
pnpm run dev

# Build para produção
pnpm run build

# Preview da build
pnpm run preview

# Linting
pnpm run lint
```

## 🎯 Como Usar

### 1. Tutorial de Boas-vindas
- Na primeira visita, você verá um tutorial interativo
- Navegue pelos slides ou pule para começar imediatamente

### 2. Pesquisando Pokémon
- Digite o nome ou número na barra de pesquisa
- Pressione Enter ou clique no ícone de busca
- Exemplos: "pikachu", "25", "charizard", "150"

### 3. Interagindo com o Pokémon
- **Clique na imagem**: Alterna entre versão normal e shiny
- **Mova o mouse para baixo**: Revela painel de detalhes
- **Clique nos botões de som**: Reproduz cries do Pokémon

### 4. Alternando Temas
- Clique no ícone de sol/lua no canto superior direito
- O tema é salvo automaticamente no localStorage

## 🎨 Cores dos Tipos Pokémon

O sistema utiliza cores oficiais para cada tipo:

| Tipo | Cor |
|------|-----|
| Normal | #A8A77A |
| Fire | #EE8130 |
| Water | #6390F0 |
| Electric | #F7D02C |
| Grass | #7AC74C |
| Ice | #96D9D6 |
| Fighting | #C22E28 |
| Poison | #A33EA1 |
| Ground | #E2BF65 |
| Flying | #A98FF3 |
| Psychic | #F95587 |
| Bug | #A6B91A |
| Rock | #B6A136 |
| Ghost | #735797 |
| Dragon | #6F35FC |
| Dark | #443429 |
| Steel | #B7B7CE |
| Fairy | #D685AD |

## 🔧 Estrutura do Projeto

```
src/
├── assets/          # Arquivos estáticos
├── components/      # Componentes React
│   └── ui/         # Componentes UI do shadcn/ui
├── hooks/          # Custom hooks
├── lib/            # Utilitários e configurações
├── App.jsx         # Componente principal
├── App.css         # Estilos personalizados
├── index.css       # Estilos globais
└── main.jsx        # Ponto de entrada
```

## 🎭 Componentes Principais

### `ThemeProvider`
Gerencia o estado global do tema (escuro/claro) usando Context API.

### `WelcomeInstructions`
Tutorial interativo de boas-vindas com slides animados.

### `Header`
Cabeçalho fixo com busca e alternador de tema.

### `PokemonDisplay`
Componente principal que exibe o Pokémon com animações.

### `PokemonDetails`
Painel deslizante com informações detalhadas.

### `SparkleEffect`
Efeito de partículas para versões shiny.

## 🎨 Animações e Efeitos

### Animações CSS Personalizadas
- `float`: Movimento flutuante sutil
- `pulse-glow`: Pulsação com brilho
- `sparkle-rotate`: Rotação com escala
- `bounce-in`: Entrada com bounce
- `shimmer`: Efeito de brilho deslizante

### Transições Framer Motion
- Entrada/saída de componentes
- Hover states interativos
- Animações de carregamento
- Transições de estado

## 📱 Responsividade

### Desktop (>768px)
- Layout horizontal otimizado
- Hover interactions completas
- Painel lateral para detalhes

### Mobile (<768px)
- Layout vertical adaptado
- Touch gestures
- Drawer bottom para detalhes
- Animações otimizadas

## 🔍 API e Dados

### PokéAPI Integration
- Endpoint: `https://pokeapi.co/api/v2/pokemon/{name-or-id}`
- Dados em tempo real
- Sprites oficiais
- Informações completas

### Tratamento de Erros
- Estados de loading
- Mensagens de erro amigáveis
- Fallbacks para dados ausentes

## 🎵 Recursos de Áudio

### Cries dos Pokémon
- **Latest**: Sons mais recentes
- **Legacy**: Sons clássicos dos jogos antigos
- Controle de volume automático (30%)
- Toggle para habilitar/desabilitar

## 🌟 Melhorias Futuras

### Funcionalidades Planejadas
- [ ] Favoritos com localStorage
- [ ] Comparação entre Pokémon
- [ ] Filtros por tipo/geração
- [ ] Modo offline com cache
- [ ] Compartilhamento social
- [ ] Pokédex completa com paginação

### Otimizações Técnicas
- [ ] Lazy loading de imagens
- [ ] Service Worker para cache
- [ ] Bundle splitting
- [ ] Performance monitoring

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Agradecimentos

- [PokéAPI](https://pokeapi.co/) - Fonte de dados dos Pokémon
- [The Pokémon Company](https://www.pokemon.com/) - Criadores do universo Pokémon
- Comunidade React e desenvolvedores open source

---

**Desenvolvido com ❤️ para fãs de Pokémon e entusiastas de tecnologia**

# PokeDexJN2.0  
