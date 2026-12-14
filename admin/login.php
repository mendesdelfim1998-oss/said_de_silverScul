<?php require __DIR__.'/../includes/bootstrap.php';
$n=(int)db()->query('SELECT COUNT(*) FROM usuarios')->fetchColumn();$err='';
if($_SERVER['REQUEST_METHOD']==='POST'){
 if(!hash_equals($_SESSION['csrf'],$_POST['csrf']??''))die('Pedido inválido.');
 $email=trim($_POST['email']??'');$s=$_POST['senha']??'';
 if($n===0){ // primeiro acesso: cria o administrador
  if(!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen($s)<8)$err='Use um email válido e uma senha com pelo menos 8 caracteres.';
  else{db()->prepare('INSERT INTO usuarios(nome,email,senha_hash) VALUES(?,?,?)')->execute([trim($_POST['nome']??'Administrador'),$email,password_hash($s,PASSWORD_DEFAULT)]);$n=1;$err='Administrador criado. Inicie sessão.';}
 }else{
  $q=db()->prepare('SELECT * FROM usuarios WHERE email=?');$q->execute([$email]);$u=$q->fetch();
  if($u&&password_verify($s,$u['senha_hash'])){session_regenerate_id(true);$_SESSION['uid']=$u['id'];header('Location: index.php');exit;}
  sleep(1);$err='Email ou senha incorretos.';}
}
?><!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Entrar – Silver School</title>
<link rel="stylesheet" href="../assets/css/style.css"></head><body><div class="box"><img src="../assets/img/logo.png" alt="" width="90" style="border-radius:50%"><h2 style="margin:12px 0"><?= $n?'Área da equipa':'Criar administrador' ?></h2>
<?php if($err):?><p class="ok <?= str_contains($err,'criado')?'':'er' ?>"><?= htmlspecialchars($err) ?></p><?php endif;?>
<form method="post"><input type="hidden" name="csrf" value="<?= $_SESSION['csrf'] ?>">
<?php if(!$n):?><label>Nome<input name="nome" required></label><?php endif;?>
<label>Email<input name="email" type="email" required></label><label>Senha<input name="senha" type="password" required minlength="8"></label>
<button class="btn"><?= $n?'Entrar':'Criar e continuar' ?></button></form><p><a href="../index.php">← Voltar ao site</a></p></div></body></html>
