# StreamerHub Showcase

Uma aplicação web moderna e responsiva para páginas de streamers, utilizando:
- HTML5 & CSS3
- Vanilla JavaScript (ES6+)
- Fetch API para carregamento de dados assíncronos
- Configuração dinâmica via `config.json`
- Design System com variáveis CSS
- Player do YouTube embutido

## Estrutura do Projeto

```
streamerpage/
├── index.html             # Ponto de entrada principal
├── config.json            # Arquivo de configuração e conteúdo
├── css/
│   ├── reset.css          # Reset de estilos (Eric Meyer)
│   ├── var.css            # Variáveis de design system
│   └── skin.css           # Estilos visuais e layout
└── js/
    ├── main.js            # Lógica principal e SPA
    └── theme.js           # Lógica de tema (opcional)
```

## Funcionalidades

### 1. Carregamento de Dados Assíncronos
- O `main.js` carrega o arquivo `config.json` na inicialização
- Todos os textos, títulos e URLs são injetados dinamicamente pelo JavaScript
- Evita recarregamento de página ao mudar de seção

### 2. Sistema de Temas Dinâmicos
- Painel de controle no header para mudar cores em tempo real
- Botões de toggle (Modo Escuro/Claro)
- Variáveis CSS (`--bg-color`, `--text-color`, etc.) atualizadas via JavaScript

### 3. Single Page Application (SPA)
- Navegação suave entre seções sem recarregamento
- Histórico de navegação básico (opcional)
- Transições CSS para transições fluidas

### 4. Player de Vídeo
- Player do YouTube embutido com IFrame API
- Autoplay habilitado com som mutado (melhor UX)
- Responsivo e responsivo

### 5. Seções Funcionais
- **Home**: Player ao vivo com chat ao vivo simulado
- **Sobre**: Biografia e informações do streamer
- **Vídeos**: Grid de vídeos com thumbnails personalizadas
- **Contato**: Links diretos para redes sociais

## Como Configurar

### 1. Atualizar `config.json`
Edite o arquivo `config.json` para personalizar o conteúdo:

```json
{
  "profile": {
    "name": "Seu Nome Aqui",
    "bio": "Descrição do streamer...",
    "avatar": "url_do_avatar.jpg"
  },
  "theme": {
    "backgroundColor": "#121212",
    "textColor": "#ffffff"
  },
  "live": {
    "title": "Título da Live",
    "youtubeId": "ID_DO_VIDEO"
  },
  "videos": [
    {
      "id": "vid1",
      "title": "Título do Vídeo 1",
      "thumbnail": "url_da_thumbnail1.jpg"
    },
    {
      "id": "vid2",
      "title": "Título do Vídeo 2",
      "thumbnail": "url_da_thumbnail2.jpg"
    }
  ],
  "mockChat": [
    {
      "user": "Usuário",
      "message": "Mensagem..."
    }
  ]
}
```

### 2. Criar Thumbnails
Crie imagens em formato 16:9 (ou similar) para os vídeos e adicione-as na pasta `assets/`:

```
assets/
├── vid1.jpg
├── vid2.jpg
└── logo.png
```

### 3. Personalizar CSS
Edite `css/var.css` para alterar o design system:

```css
:root {
  --primary-color: #6366f1;      /* Roxo */
  --secondary-color: #1e1b4b;    /* Roxo escuro */
  --accent-color: #06b6d4;       /* Ciano */
  
  --bg-color: #0f172a;           /* Azul noite */
  --surface-color: #1e293b;      /* Slate escuro */
  --text-color: #f8fafc;           /* Branco quase puro */
  
  --border-color: #334155;       /* Cinza azulado */
  --border-radius: 12px;
  --font-family: 'Inter', sans-serif;
}
```

## Testes

### 1. Verificação de Console
Abra o console do navegador para verificar se:
```
✔ Config carregado com sucesso!
✔ Tema configurado: [cor]
✔ Navegação SPA configurada
✔ Profile info rendered
✔ Videos rendered
✔ Chat iniciado
```

### 2. Testar Temas
- Clique nos botões do header para mudar cores
- Verifique se as cores se aplicam corretamente em todas as seções

### 3. Testar Navegação
- Clique em "Sobre", "Vídeos", "Contato"
- Verifique se a seção correspondente aparece sem recarregamento
- Volte para "Home" e verifique se volta ao estado inicial

## Requisitos

- Navegador moderno compatível com HTML5 & CSS3
- Suporte a JavaScript (ES6+)
- CORS habilitado para carregamento do JSON (padrão em localhost)

## Licença

Este projeto é de código aberto e pode ser utilizado livremente. Sinta-se à vontade para modificar e adaptar às suas necessidades.

## Autores

Baseado nos arquivos fornecidos:
- `config.json` - Conteúdo e dados
- `css/
