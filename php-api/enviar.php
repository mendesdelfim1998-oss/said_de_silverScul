<?php
require __DIR__.'/../includes/bootstrap.php';
if($_SERVER['REQUEST_METHOD']!=='POST')json(['erro'=>'metodo'],405);
$i=json_decode(file_get_contents('php://input'),true)?:[];
if(!empty($i['site']))json(['ok'=>true]); // honeypot
if(time()-($_SESSION['ult']??0)<15)json(['erro'=>'Aguarde alguns segundos antes de enviar de novo.'],429);
$t=($i['tipo']??'')==='visita'?'visita':'matricula';
$nome=trim($i['nome']??'');$tel=trim($i['telefone']??'');
if(mb_strlen($nome)<3||mb_strlen($nome)>150||!preg_match('/^[0-9+()\s-]{6,40}$/',$tel))json(['erro'=>'Verifique o nome e o telefone.'],422);
$email=trim($i['email']??'');if($email!==''&&!filter_var($email,FILTER_VALIDATE_EMAIL))json(['erro'=>'Email inválido.'],422);
$d=$h=null;
if($t==='visita'){$d=$i['data']??'';$h=$i['hora']??'';
 if(!preg_match('/^\d{4}-\d{2}-\d{2}$/',$d)||$d<date('Y-m-d')||!preg_match('/^\d{2}:\d{2}$/',$h))json(['erro'=>'Escolha uma data (a partir de hoje) e uma hora.'],422);}
db()->prepare('INSERT INTO inscricoes(tipo,nome,telefone,email,curso,data_visita,hora_visita,mensagem) VALUES(?,?,?,?,?,?,?,?)')
 ->execute([$t,$nome,$tel,$email,mb_substr(trim($i['curso']??''),0,120),$d,$h,mb_substr(trim($i['mensagem']??''),0,1000)]);
$_SESSION['ult']=time();json(['ok'=>true]);
