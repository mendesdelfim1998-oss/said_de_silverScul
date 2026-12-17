# Site Silver School (PHP + MySQL)
Site público (cursos, avisos, matrícula, agendamento de visita) com painel da equipa. Alterações no painel aparecem no site em até 8 segundos, sem recarregar. O site é dividido **página a página** (Início, Cursos, Avisos, Matrícula, Contactos): o menu mostra só a página clicada, cada uma com a sua imagem de capa (`assets/img/pag-*.svg`). O botão **Ouvir leitura** abre um leitor profissional que lê em português **por capítulos**, mudando automaticamente para a página do capítulo (com imagem), com destaque do trecho lido, lista de capítulos, anterior/seguinte, pausar/retomar, parar e velocidade ajustável; com texto selecionado lê só esse trecho. Contactos: WhatsApp **+245 956 174 134** e email **mendesdelfim1998@gmail.com** — no formulário, os botões de WhatsApp/email enviam a matrícula preenchida para esses destinos (e o envio principal continua a guardar no painel). Na página de Cursos, clicar num curso abre a ficha de matrícula já com o curso selecionado; ao premir **WhatsApp com PDF** ou **email com PDF**, o site gera e descarrega a ficha em `matricula-silver-school.pdf` para anexar à conversa/email que abre a seguir (o WhatsApp e o email não aceitam anexos automáticos por link). Na página inicial, a **foto da equipa** (`assets/img/equipa-silver-school.jpg`, a mesma da página oficial no Facebook) e botões grandes para o **Facebook, TikTok, YouTube e Instagram** da Silver School (URLs configuráveis no painel, secção “Texto e contactos”; o Facebook aponta para a foto oficial da escola); os botões de WhatsApp/email são pequenos (`.btn.sm`) e todo o layout se ajusta a qualquer ecrã. O rodapé profissional (3 colunas — escola e redes sociais, Localização e Contactos, Ligações Rápidas — mais barra de copyright) aparece no fim de todas as páginas; na página Contactos mostra também a imagem de capa no topo do rodapé.

## Instalar no WAMP64
1. Copie a pasta para `C:\wamp64\www\silver-school-site`.
2. Abra o phpMyAdmin → Importar → `database/schema.sql`.
3. Se necessário, ajuste `includes/config.php` (por defeito: root, sem senha).
4. Abra `http://localhost/silver-school-site/` e depois `/admin/login.php`: no primeiro acesso cria o administrador.

## Estrutura
index.php · php-api/ (dados.php, enviar.php — PHP local) · api/ (dados.js, enviar.js — Serverless Vercel) · admin/ (login, painel, api) · includes/ · assets/ · database/schema.sql

## Vercel (online)
Site público pronto para a Vercel: `index.html` estático + Serverless Functions (`api/dados.js`, `api/enviar.js`) com Neon Postgres (`DATABASE_URL`) para guardar as matrículas enviadas online — **teste grátis (Vercel Hobby + Neon Free) e plano pago acessível no mesmo sítio, sem migração**. Passo-a-passo completo em **DEPLOY_VERCEL.md**. O painel da equipa continua na versão PHP/WAMP local.

## Produção
Use HTTPS, senha forte e um utilizador MySQL próprio (não root). A criação de administrador só aparece enquanto não existir nenhum utilizador.
