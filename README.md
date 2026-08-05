# Sistema de Governança e Gestão de TI do Ministério da Defesa (PDTI 2024-2027)

Aplicação web interativa para acompanhamento, priorização, gestão de orçamentos e eventos de risco do Plano Diretor de Tecnologia da Informação e Comunicação (PDTI).

---

## 🚀 Como Publicar no GitHub Pages

Existem duas maneiras simples para publicar esta página no GitHub Pages:

### Opção 1: Publicação Automática (GitHub Actions - Recomendado)

O projeto já está equipado com a Action em `.github/workflows/deploy.yml`.

1. Envie o código para o seu repositório no GitHub:
   ```bash
   git add .
   git commit -m "Deploy inicial"
   git push origin main
   ```
2. No seu repositório no GitHub, acesse **Settings** > **Pages**.
3. Em **Source**, selecione **GitHub Actions**.
4. Pronto! Cada commit na branch `main` irá construir e publicar o site automaticamente.

---

### Opção 2: Publicação Manual via Terminal (`gh-pages`)

O pacote `gh-pages` e os scripts já foram configurados no `package.json`.

1. Faça o commit e envie seu projeto para o GitHub:
   ```bash
   git add .
   git commit -m "Publicar site"
   git push origin main
   ```
2. Execute o comando de deploy no terminal:
   ```bash
   npm run deploy
   ```
3. O comando irá compilar o projeto (`vite build`) e enviar a pasta `dist` para a branch `gh-pages` do seu repositório.
4. No repositório GitHub, acesse **Settings** > **Pages** e certifique-se de que a fonte está definida para a branch `gh-pages` / `/ (root)`.

---

## 💻 Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```
