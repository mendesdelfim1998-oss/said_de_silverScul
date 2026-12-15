<?php require __DIR__.'/includes/bootstrap.php'; $init=json_encode(dados(),JSON_UNESCAPED_UNICODE|JSON_HEX_TAG|JSON_HEX_AMP); ?>
<!doctype html>
<html lang="pt"><head><meta charset="utf-8"><title>Silver School – Centro de Formação Linguística</title>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0f2a4a">
<meta name="description" content="Cursos de Português, Francês, Inglês e Informática. Faça a sua matrícula ou agende uma visita.">
<link rel="icon" href="assets/img/favicon.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Source+Sans+3:wght@400;600&display=swap">
<link rel="stylesheet" href="assets/css/style.css?v=14"></head><body>
<header><div class="w"><a class="brand" href="#inicio" data-page="inicio" aria-label="Silver School — página inicial"><img src="assets/img/logo.png" alt="Logótipo da Silver School"><span class="brand-txt"><b>Silver School</b><small>Centro de Formação Linguística</small></span></a>
<nav>
<a href="#inicio" data-page="inicio"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>Início</a>
<a href="#cursos" data-page="cursos"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>Cursos</a>
<a href="#avisos" data-page="avisos"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>Avisos</a>
<a href="#matricula" data-page="matricula"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Matrícula</a>
<a href="#contactos" data-page="contactos"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>Contactos</a>
</nav><a class="btn head-cta" href="#matricula" data-page="matricula" onclick="setTab('matricula')"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>Inscrever-se</a></div></header>
<div class="hero pagina on" data-pag="inicio"><div class="w"><div><h1 id="t1"></h1><figure class="hero-alunos-f"><img class="pag-img hero-alunos" src="assets/img/alunos-silver-school.jpg" alt="Grupo de alunos e formandos da Silver School em frente à escola" loading="eager"><figcaption>Os nossos alunos e formandos.</figcaption></figure><p id="t2"></p><a class="btn" href="#matricula" data-page="matricula" onclick="setTab('matricula')"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Fazer matrícula</a><a class="btn s" href="#matricula" data-page="matricula" onclick="setTab('visita')"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>Agendar visita</a> <button class="btn s" id="ler" type="button" aria-pressed="false" title="Ouvir o site em voz alta, por capítulos (ou só o texto selecionado)"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.6 5.4a9 9 0 0 1 0 13.2"/></svg><span id="lerTxt">Ouvir leitura</span></button>
<div class="soc" aria-label="Redes sociais da Silver School"><span class="soc-t">Siga a Silver School:</span>
<a class="soc-btn fb" id="socFb" href="https://www.facebook.com/photo/?fbid=122117880776882391&set=pb.61576471738489.-2207520000" target="_blank" rel="noopener" aria-label="Silver School no Facebook"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>Facebook</a>
<a class="soc-btn tt" id="socTt" href="https://www.tiktok.com/search?q=Silver%20School" target="_blank" rel="noopener" aria-label="Silver School no TikTok"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>TikTok</a>
<a class="soc-btn yt" id="socYt" href="https://www.youtube.com/results?search_query=Silver+School" target="_blank" rel="noopener" aria-label="Silver School no YouTube"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>YouTube</a>
<a class="soc-btn ig" id="socIg" href="https://www.instagram.com/explore/search/keyword/?q=Silver%20School" target="_blank" rel="noopener" aria-label="Silver School no Instagram"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>Instagram</a>
</div></div>
<img src="assets/img/logo.png" alt="Centro de Formação Linguística Silver School"><figure class="pag-imgw"><img class="pag-img" src="assets/img/equipa-silver-school.jpg" alt="Equipa da Silver School em frente ao banner de boas-vindas do Centro de Formação Linguística" loading="eager"><figcaption>Seja bem-vindo à Silver School — Centro de Formação Linguística.</figcaption></figure></div></div>
<main>
<section id="cursos" class="pagina" data-pag="cursos"><div class="w"><figure class="pag-imgw"><img class="pag-img" src="assets/img/sala-informatica.jpg" style="object-position:center 32%" alt="Alunos na sala de informática da Silver School, com o professor e o logótipo CFLSS no ecrã" loading="lazy"></figure><h2><svg class="ic ic-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>Cursos</h2><p class="hint">Clique num curso — por exemplo, <b>Português</b> — para abrir a ficha de matrícula já com o curso selecionado.</p><div class="g" id="cs"></div></div></section>
<section id="avisos" class="pagina" data-pag="avisos" style="background:var(--sf)"><div class="w"><figure class="pag-imgw"><img class="pag-img" src="assets/img/equipa-silver-school.jpg" style="object-position:center 22%" alt="Equipa da Silver School em frente ao banner de boas-vindas do Centro de Formação Linguística" loading="lazy"></figure><h2><svg class="ic ic-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>Avisos e informações</h2><div id="ns"></div></div></section>
<section id="matricula" class="pagina" data-pag="matricula"><div class="w"><figure class="pag-imgw"><img class="pag-img poster" src="assets/img/cartaz-cursos-silver-school.jpg" alt="Cartaz da Silver School: cursos de Inglês, Francês e Português; inscrição 3.000 XOF, mensalidade 5.000 XOF, manual de apoio 2.000 XOF, camisola 3.500 XOF, total 23.500 XOF; duração de 3 meses, de segunda a sexta-feira" loading="lazy"></figure><h2><svg class="ic ic-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Matrícula e agendamento</h2>
<div class="tabs"><button class="btn on" id="tm" type="button" onclick="setTab('matricula')"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>Matrícula</button><button class="btn" id="tv" type="button" onclick="setTab('visita')"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>Agendar visita</button></div>
<form id="f" novalidate><label>Nome completo<input name="nome" required maxlength="150" autocomplete="name"></label>
<label>Telefone / WhatsApp<input name="telefone" type="tel" required autocomplete="tel"></label>
<label>Email (opcional)<input name="email" type="email" autocomplete="email"></label>
<label>Curso<select name="curso" id="sel"></select></label>
<div id="dv" style="display:none;gap:12px"><label>Data<input name="data" type="date"></label><label>Hora<input name="hora" type="time"></label></div>
<label>Mensagem (opcional)<textarea name="mensagem" rows="3" maxlength="1000"></textarea></label>
<input name="site" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
<button class="btn" id="sb">Enviar matrícula</button>
<div class="ctacts"><span>ou contacte diretamente:</span>
<button class="btn sm zap" id="czap" type="button" title="WhatsApp +245 956 174 134 — envia a ficha em PDF" aria-label="Enviar por WhatsApp com PDF para +245 956 174 134"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>WhatsApp · PDF</button>
<button class="btn sm mailb" id="cemail" type="button" title="Email mendesdelfim1998@gmail.com — envia a ficha em PDF" aria-label="Enviar por email com PDF para mendesdelfim1998@gmail.com"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>Email · PDF</button>
<small class="pdfnote">Ao clicar num destes botões, descarrega primeiro a ficha preenchida em <b>PDF</b> (<b>matricula-silver-school.pdf</b>) para anexar à conversa de WhatsApp ou ao email que abre a seguir.</small>
</div></form><div id="msg" role="status"></div></div></section>
</main>
<footer class="foot" id="rodape"><div class="w"><figure class="pag-imgw foot-banner"><img class="pag-img" src="assets/img/contacto-aluno-computador.jpg" style="object-position:center 30%" alt="Aluno a preencher o formulário no computador na sala de informática da Silver School" loading="lazy"></figure><div class="foot-grid">
<div class="foot-col">
<div class="foot-brand"><img src="assets/img/logo.png" alt="Logótipo da Silver School"><div><h3 class="foot-nome">Silver School</h3><p class="foot-sub">Centro de Formação Linguística</p></div></div>
<p class="foot-desc">Português, Francês, Inglês e Informática.<br>Ensinar com amor, rigor e transparência.</p>
<div class="fsoc" aria-label="Redes sociais da Silver School">
<a id="fsocFb" class="fb" href="https://www.facebook.com/photo/?fbid=122117880776882391&set=pb.61576471738489.-2207520000" target="_blank" rel="noopener" aria-label="Silver School no Facebook"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
<a id="fsocTt" class="tt" href="https://www.tiktok.com/search?q=Silver%20School" target="_blank" rel="noopener" aria-label="Silver School no TikTok"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></a>
<a id="fsocYt" class="yt" href="https://www.youtube.com/results?search_query=Silver+School" target="_blank" rel="noopener" aria-label="Silver School no YouTube"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg></a>
<a id="fsocIg" class="ig" href="https://www.instagram.com/explore/search/keyword/?q=Silver%20School" target="_blank" rel="noopener" aria-label="Silver School no Instagram"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
</div>
</div>
<div class="foot-col"><h4 id="footCtTit" class="foot-tit"><svg class="ic ic-h" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>Localização e Contactos</h4><div id="ct"></div>
<div class="ctbtns">
<a class="btn sm zap" id="footZap" title="WhatsApp +245 956 174 134" href="https://wa.me/245956174134?text=Ol%C3%A1%2C%20Silver%20School!%20Gostaria%20de%20mais%20informa%C3%A7%C3%B5es." target="_blank" rel="noopener"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>Falar no WhatsApp</a>
<a class="btn sm s" id="footMail" title="mendesdelfim1998@gmail.com" href="mailto:mendesdelfim1998@gmail.com?subject=Contacto%20—%20Silver%20School"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>Enviar email</a>
</div>
</div>
<div class="foot-col"><h4 class="foot-tit">Ligações Rápidas</h4>
<ul class="foot-links">
<li><a href="#inicio" data-page="inicio">Início</a></li>
<li><a href="#cursos" data-page="cursos">Cursos</a></li>
<li><a href="#matricula" data-page="matricula" onclick="setTab('matricula')">Fazer matrícula</a></li>
<li><a href="#matricula" data-page="matricula" onclick="setTab('visita')">Agendar visita</a></li>
<li><a id="fsocFbL" href="https://www.facebook.com/photo/?fbid=122117880776882391&set=pb.61576471738489.-2207520000" target="_blank" rel="noopener">Página oficial no Facebook</a></li>
<li><a href="admin/login.php">Área da equipa</a></li>
</ul></div>
</div></div>
<div class="foot-bar"><p>© 2026 Silver School — Centro de Formação Linguística. Todos os direitos reservados.</p><small>Português · Francês · Inglês · Informática — Ensinar com amor, rigor e transparência.</small><small class="assinatura">Desenvolvido por <b>Desenvolvedor Del</b></small></div></footer>
<!-- rodapé profissional (acima) -->
<!-- Leitor de leitura em voz alta, dividido por capítulos -->
<div id="player" hidden role="region" aria-label="Leitor de leitura em voz alta">
 <div class="pl-top">
  <span class="pl-ico" id="capIco" aria-hidden="true"></span>
  <div class="pl-meta">
   <b id="capTitulo">Leitura</b>
   <span id="capTexto" aria-live="polite">—</span>
  </div>
  <label class="pl-vel"><span>Velocidade</span>
   <select id="vel" aria-label="Velocidade da leitura">
    <option value="0.85">0,85×</option><option value="1" selected>1×</option><option value="1.15">1,15×</option><option value="1.3">1,3×</option>
   </select></label>
  <button class="pl-btn" id="btnCapitulos" type="button" aria-label="Lista de capítulos" aria-expanded="false" title="Capítulos"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg></button>
  <button class="pl-btn" id="btnFechar" type="button" aria-label="Fechar leitor" title="Fechar"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
 </div>
 <div class="pl-prog"><i id="prog"></i></div>
 <div class="pl-controlo">
  <span class="pl-cap" id="capCount">Capítulo 1 de 5</span>
  <div class="pl-botoes">
   <button class="pl-btn" id="btnAnt" type="button" aria-label="Capítulo anterior" title="Capítulo anterior"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><polygon points="19 20 9 12 19 4" fill="currentColor"/><line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
   <button class="pl-main" id="btnPlay" type="button" aria-label="Reproduzir ou pausar" title="Reproduzir / Pausar"></button>
   <button class="pl-btn" id="btnSeg" type="button" aria-label="Capítulo seguinte" title="Capítulo seguinte"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><polygon points="5 4 15 12 5 20" fill="currentColor"/><line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
   <button class="pl-btn" id="btnParar" type="button" aria-label="Parar leitura" title="Parar"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg></button>
  </div>
  <span class="pl-estado" id="capEstado" role="status">Pronto</span>
 </div>
 <ol class="pl-lista" id="capLista" hidden></ol>
</div>
<script>window.INIT=<?= $init ?>;</script><script src="assets/js/app.js?v=15"></script></body></html>
