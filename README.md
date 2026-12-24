# Alfa Gym - Website

Website da Academia Alfa Gym construído com HTML, CSS e JavaScript.

## 🚀 Características

- **Design Responsivo** - Otimizado para desktop e mobile
- **Formulário de Contato** - Envio de emails via FormSubmit
- **WhatsApp Flutuante** - Botão de contato direto via WhatsApp
- **Smooth Scrolling** - Navegação suave entre seções
- **Identidade própria** - Símbolo, cores e tipografia (Archivo) da marca

## 📋 Pré-requisitos

- Um navegador web moderno
- Nenhuma dependência de servidor necessária (estático puro)

## ⚙️ Configuração

### 1. Clonar o repositório

```bash
git clone https://github.com/oberyn-m/alfagym.git
cd alfagym
```

### 2. Preencher os contatos

Edite o arquivo `config.js` com o e-mail e o WhatsApp da academia:

```javascript
const CONFIG = {
  CONTACT_EMAIL: 'seu-email@exemplo.com',
  WHATSAPP: '55DDDNUMERO'
};
```

Enquanto os campos estiverem vazios, os botões de WhatsApp ficam ocultos e o formulário avisa que está indisponível.

### 3. Abrir o site

Como este é um site estático, você pode simplesmente:

- Abrir o arquivo `index.html` diretamente no navegador
- Ou usar um servidor local (recomendado):

```bash
# Com Live Server no VS Code
# Instale a extensão "Live Server" e clique em "Go Live"
```

Depois acesse: `http://localhost:8000`

## 📧 Configurar Formulário de Contato

O formulário usa **FormSubmit** para enviar emails sem backend:

1. Edite o arquivo `config.js` com seu email
2. Ao enviar o primeiro email, você receberá um link de confirmação (verifique spam)
3. Clique no link para ativar o formulário
4. Pronto! Todos os emails futuros serão enviados para seu inbox

## 📁 Estrutura do Projeto

```
alfa-gym/
├── index.html              # Arquivo HTML principal
├── style.css               # Estilos CSS
├── script.js               # JavaScript
├── config.js               # Contatos (e-mail e WhatsApp)
├── images/                 # Imagens do projeto
│   ├── workout1-6.jpg
│   ├── trainer1-4.jpg
│   ├── diet1-6.jpg
│   ├── hero.jpg e sobre.jpg
│   └── icone.svg       # Símbolo da marca
└── README.md               # Este arquivo
```

## 🎨 Personalizações

### Mudar as Cores

Edite `style.css`:

```css
:root {
  --ferro: #141212;    /* fundos escuros e textos */
  --anilha: #d3200f;   /* cor de destaque */
}
```

## 👥 Autor

Desenvolvido com ❤️ por [Isaac Matos](https://github.com/oberyn-m).

---

**Última atualização:** 24 de dezembro de 2026
