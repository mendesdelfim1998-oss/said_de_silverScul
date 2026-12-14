<?php require __DIR__.'/../includes/bootstrap.php';if(empty($_SESSION['uid'])){header('Location: login.php');exit;} ?>
<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Painel – Silver School</title>
<meta name="csrf" content="<?= $_SESSION['csrf'] ?>"><link rel="icon" href="../assets/img/favicon.png"><link rel="stylesheet" href="../assets/css/style.css?v=14"></head><body>
<header><div class="w"><a class="brand" href="../index.php" target="_blank" aria-label="Silver School — ver site"><img src="../assets/img/logo.png" alt=""><span class="brand-txt"><b>Painel da equipa</b><small>Silver School</small></span></a><nav><a href="../index.php" target="_blank"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>Ver site</a><a href="logout.php"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>Sair</a></nav></div></header>
<div class="adm"><div id="st" role="status" class="ok" style="display:none"></div>
<h2>Pedidos recebidos</h2><div id="ins"></div>
<h2>Texto e contactos</h2><div id="cfg"></div>
<h2>Cursos</h2><div id="cur"></div>
<h2>Avisos</h2><div id="avi"></div></div><script src="../assets/js/admin.js"></script></body></html>
