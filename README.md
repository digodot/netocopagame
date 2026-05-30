# ⚽ Neto Copa Game

Quiz de futebol multiplayer com ranking global. 100 perguntas, sons e animações.

---

## 🚀 Rodando localmente

### Pré-requisitos
- Node.js 18+ instalado → verifique com `node -v`
- npm (já vem junto com o Node)

### Passo a passo

```bash
# 1. Entre na pasta do projeto
cd neto-copa-game

# 2. Instale as dependências
npm install

# 3. Inicie o servidor
npm start
```

Acesse no navegador: **http://localhost:3000**

> Durante o desenvolvimento, use `npm run dev` para reinício automático ao salvar arquivos (requer `nodemon`, já listado nas devDependencies).

---

## 📁 Estrutura do projeto

```
neto-copa-game/
├── server.js            ← Servidor Express + rotas de API
├── package.json
├── db/
│   ├── database.js      ← Conexão e criação do banco SQLite
│   └── game.db          ← Arquivo do banco (criado automaticamente)
└── public/
    ├── index.html       ← Interface do jogo
    ├── questions.json   ← 100 perguntas
    ├── css/
    │   └── style.css
    └── js/
        ├── game.js      ← Lógica do jogo
        └── sounds.js    ← Sons via Web Audio API
```

---

## 🌐 Sugestões de deploy em produção

### Opção 1 — Railway (recomendado, gratuito para começar)
1. Crie conta em https://railway.app
2. Conecte seu repositório GitHub
3. Railway detecta Node.js automaticamente e faz o deploy
4. Para persistir o SQLite, adicione um volume em `/app/db`
5. Configure a variável de ambiente: `PORT=3000`

**Limitação do SQLite em nuvem:** o arquivo `.db` é apagado a cada novo deploy se não usar volume persistente.

---

### Opção 2 — Migrar para PostgreSQL (para produção séria)

Instale:
```bash
npm install pg
npm uninstall better-sqlite3
```

Substitua `db/database.js` por uma conexão com `pg` usando `DATABASE_URL`.  
Serviços gratuitos de PostgreSQL: **Supabase**, **Neon**, **Railway**.

Exemplo de `database.js` com PostgreSQL:
```js
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
module.exports = pool;
```

E adapte as queries para usar `pool.query('SELECT ...', [params])` (async/await).

---

### Opção 3 — VPS (DigitalOcean, Hetzner, etc.)

```bash
# No servidor
git clone seu-repo
cd neto-copa-game
npm install --production
npm start

# Para manter rodando em background, use PM2:
npm install -g pm2
pm2 start server.js --name copa-game
pm2 save
pm2 startup
```

Use **Nginx** como proxy reverso:
```nginx
server {
    listen 80;
    server_name seudominio.com.br;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
    }
}
```

Adicione SSL gratuito com: `sudo certbot --nginx`

---

### Opção 4 — Vercel/Netlify (com cuidados)

Essas plataformas são serverless e **não suportam SQLite** nativamente.  
Nesse caso, substitua o banco por:
- **Vercel KV** (Redis) para ranking simples
- **PlanetScale** ou **Neon** (MySQL/PostgreSQL serverless)
- **Firebase Firestore** (NoSQL, bem fácil de integrar)

---

## 🔧 Variáveis de ambiente sugeridas

Crie um arquivo `.env` na raiz:

```env
PORT=3000
NODE_ENV=production
```

Instale `dotenv` para carregar:
```bash
npm install dotenv
```

No topo do `server.js`:
```js
require('dotenv').config();
```

---

## 📊 Melhorias futuras sugeridas

- [ ] Autenticação com Google OAuth (usando `passport.js`)
- [ ] Ranking por semana/mês com filtros
- [ ] Modo torneio com brackets
- [ ] Perguntas com imagens (escudos, fotos de craques)
- [ ] WebSocket para multiplayer em tempo real (`socket.io`)
- [ ] PWA (Progressive Web App) para instalar no celular
- [ ] Admin panel para adicionar perguntas

---

## 📦 Dependências principais

| Pacote | Versão | Uso |
|--------|--------|-----|
| express | ^4.18 | Servidor HTTP |
| better-sqlite3 | ^9.4 | Banco de dados local |
| nodemon | ^3.0 | Auto-reload em dev |
