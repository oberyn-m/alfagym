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

### 3. Planos, endereço, horários e redes sociais

Ficam em `dados.json` e são editados pelo [Pages CMS](https://app.pagescms.org), sem mexer em código:

1. Entre com o GitHub e instale o app do Pages CMS só neste repositório
2. Abra o projeto e edite **Informações da academia**
3. Em **Collaborators**, convide os gestores por e-mail (não precisam de conta no GitHub)

Cada alteração salva vira um commit, e a Vercel publica em seguida. Campos do painel são definidos em `.pages.yml`.

O que estiver vazio não aparece no site. Enquanto **Dados ilustrativos** estiver ligado, as seções mostram um aviso; desligue ao preencher os dados reais.

### 4. Abrir o site

Como este é um site estático, você pode simplesmente:

- Usar um servidor local, com o comando abaixo (recomendado)
- Ou abrir o `index.html` direto no navegador (planos, endereço, horários e redes não aparecem assim)

```bash
python3 -m http.server 8000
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
├── dados.json              # Planos, endereço, horários e redes (editado pelo painel)
├── dados.js                # Mostra o dados.json no site
├── .pages.yml              # Campos do painel (Pages CMS)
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
