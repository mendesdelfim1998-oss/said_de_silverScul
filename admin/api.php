<?php require __DIR__.'/../includes/bootstrap.php';
if(empty($_SESSION['uid']))json(['erro'=>'auth'],401);
$a=$_GET['a']??'';$in=json_decode(file_get_contents('php://input'),true)?:[];
if($_SERVER['REQUEST_METHOD']==='POST'&&!hash_equals($_SESSION['csrf'],$_SERVER['HTTP_X_CSRF']??''))json(['erro'=>'csrf'],403);
$P=db();$id=(int)($in['id']??0);$s=fn($k,$n=255)=>mb_substr(trim((string)($in[$k]??'')),0,$n);
function ins(){return db()->query('SELECT * FROM inscricoes ORDER BY criado DESC LIMIT 200')->fetchAll();}
switch($a){
 case 'all':json(['cfg'=>cfg(),'cursos'=>$P->query('SELECT * FROM cursos ORDER BY ordem,id')->fetchAll(),'avisos'=>$P->query('SELECT * FROM avisos ORDER BY criado DESC')->fetchAll(),'ins'=>ins()]);
 case 'ins':json(ins());
 case 'save_curso':if(!$s('nome'))json(['erro'=>'Nome obrigatório'],422);
  $v=[$s('nome',120),$s('descricao',2000),$s('preco',60),(int)($in['ordem']??0),empty($in['ativo'])?0:1];
  if($id)$P->prepare('UPDATE cursos SET nome=?,descricao=?,preco=?,ordem=?,ativo=? WHERE id=?')->execute([...$v,$id]);
  else $P->prepare('INSERT INTO cursos(nome,descricao,preco,ordem,ativo) VALUES(?,?,?,?,?)')->execute($v);json(['ok'=>1]);
 case 'del_curso':$P->prepare('DELETE FROM cursos WHERE id=?')->execute([$id]);json(['ok'=>1]);
 case 'save_aviso':if(!$s('titulo'))json(['erro'=>'Título obrigatório'],422);
  $v=[$s('titulo',160),$s('texto',3000),empty($in['ativo'])?0:1];
  if($id)$P->prepare('UPDATE avisos SET titulo=?,texto=?,ativo=? WHERE id=?')->execute([...$v,$id]);
  else $P->prepare('INSERT INTO avisos(titulo,texto,ativo) VALUES(?,?,?)')->execute($v);json(['ok'=>1]);
 case 'del_aviso':$P->prepare('DELETE FROM avisos WHERE id=?')->execute([$id]);json(['ok'=>1]);
 case 'save_cfg':foreach(['t1','t2','end','tel','whatsapp','email','hor','fb','tiktok','youtube','ig'] as $k)if(isset($in[$k]))$P->prepare('INSERT INTO config(chave,valor) VALUES(?,?) ON DUPLICATE KEY UPDATE valor=VALUES(valor)')->execute([$k,$s($k,1000)]);json(['ok'=>1]);
 case 'estado':if(!in_array($in['estado']??'',['novo','contactado','concluido']))json(['erro'=>'estado'],422);$P->prepare('UPDATE inscricoes SET estado=? WHERE id=?')->execute([$in['estado'],$id]);json(['ok'=>1]);
 case 'del_ins':$P->prepare('DELETE FROM inscricoes WHERE id=?')->execute([$id]);json(['ok'=>1]);
}
json(['erro'=>'acao'],400);
