# JudgeOne App

Este é o frontend leve e funcional do **JudgeOne**, um avaliador musical com IA que permite submissão de:

- Gravações (YouTube ou áudio)
- Partituras em PDF
- Avaliação por comparação ou partitura
- Escolha de idioma de resposta (pt, en, es)

---

## 🚀 Como executar este projeto

### 1. Subir no GitHub

- Crie um repositório chamado `judgeone-app`
- Envie os arquivos: `index.html`, `style.css`, `script.js`, `README.md`
- (opcional) Crie a pasta `assets/` com logotipo ou favicon

### 2. Fazer o deploy no Vercel

- Acesse [https://vercel.com](https://vercel.com)
- Clique em “Add New Project”
- Conecte sua conta GitHub
- Selecione o repositório `judgeone-app`
- Clique em “Deploy”
- Pronto! O site estará online com link público.

---

## 🧠 Lógica de envio

- O formulário envia os dados via `POST` para um webhook do Make
- O campo de upload permite envio de `.pdf` (partitura)
- A lógica de envio está no `script.js`

> ⚠️ Lembre-se de configurar seu webhook Make e substituir a URL no código.

---

## 📄 Estrutura de arquivos

