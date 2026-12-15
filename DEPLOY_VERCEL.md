# Publicar a Silver School na Vercel (site público)

O site tem duas versões que partilham os mesmos `assets/`:

| | Local (WAMP) | Vercel (online) |
|---|---|---|
| Página | `index.php` (PHP + MySQL) | `index.html` (instantâneo estático gerado) |
| Dados | `php-api/dados.php` / `php-api/enviar.php` | `api/dados.js` / `api/enviar.js` (Serverless) + Neon |
| Painel da equipa | completo (`admin/`, sessão PHP) | por portar — ver nota abaixo |

O `assets/js/app.js` tenta primeiro `/api/dados` e `/api/enviar` e, se não existirem (404 no PHP local), usa as versões `.php`. Assim o mesmo código funciona nos dois sítios.

## Passos (uma vez)

1. **Base de dados Neon (grátis):** criar projeto em <https://console.neon.tech> → SQL Editor → colar e correr `database/neon-schema.sql` → copiar a *connection string* (driver `psycopg2`/`-pooler` também serve).
2. **Importar na Vercel:** <https://vercel.com/new> → importar esta pasta/repositório → Framework “Other” → Deploy. Sem a variável do passo 3 o site continua a funcionar com os dados de `lib/seed.json`, mas os envios não ficam guardados.
3. **Variável de ambiente:** Settings → Environment Variables → `DATABASE_URL` = connection string do Neon (Production). Redeploy.
4. **Domínio (opcional):** Settings → Domains → adicionar o domínio da escola.

## Atualizar o site depois

- Textos/cursos/avisos: no **painel local (WAMP)** ou diretamente nas tabelas do Neon; o site online atualiza sozinho a cada 8s via `/api/dados`.
- Para regenerar o `index.html` (ex.: nova foto/texto fixo no HTML): com o WAMP a correr, `curl http://127.0.0.1:8088/index.php -o index.html` e redeploy.
- Fotos novas: colocar em `assets/img/` (o `vercel.json` já dá cache de 1 dia aos assets).

## Limitações conhecidas na Vercel

- O **painel da equipa** (`admin/`) é PHP/MySQL e não corre na Vercel; continua a funcionar no WAMP local. As inscrições feitas no site online ficam guardadas no Neon (tabela `inscricoes`) e podem ser vistas no SQL Editor do Neon.
- Os ficheiros `.php` são **excluídos do deploy da Vercel** (`.vercelignore`) e os endpoints PHP vivem em `php-api/` — **nunca** na pasta `api/`, porque dois ficheiros com o mesmo caminho sem extensão (`api/dados.js` + `api/dados.php`) fazem a Vercel falhar o deployment (“conflicting paths”). Os pedidos a `/api/dados.php` e `/php-api/dados.php` são reescritos para `/api/dados` pelo `vercel.json`.
- Sem `DATABASE_URL`, `POST /api/enviar` responde sucesso sem persistir (modo demonstração) — configurar a variável para produção.
- Envio por WhatsApp/email com PDF: o download do PDF e a abertura do WhatsApp/email são 100% no navegador, funcionam igual na Vercel.

## Teste local da versão Vercel

```bash
npm i -g vercel   # uma vez
cp .env.example .env.local   # preencher DATABASE_URL (opcional)
vercel dev
```
