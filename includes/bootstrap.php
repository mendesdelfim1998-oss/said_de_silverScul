<?php
require __DIR__.'/config.php';
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax']);
session_start();
if(empty($_SESSION['csrf']))$_SESSION['csrf']=bin2hex(random_bytes(16));
function db():PDO{static $p;if(!$p){
 try{$p=new PDO('mysql:host='.DB_HOST.';dbname='.DB_NAME.';charset=utf8mb4',DB_USER,DB_PASS,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);}
 catch(Throwable $e){ // base de dados desligada: erro limpo (503), sem stack trace nem detalhes sensíveis
  if(strpos($_SERVER['SCRIPT_NAME']??'','api')!==false)json(['erro'=>'Base de dados temporariamente indisponível. Tente mais tarde.'],503);
  http_response_code(503);
  echo '<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Silver School — Indisponível</title></head><body style="font-family:sans-serif;text-align:center;padding:60px 20px;color:#14233a"><h1>Silver School</h1><p>O site está temporariamente indisponível porque a base de dados está desligada.</p><p>Inicie o WAMP (MySQL/Apache) e tente novamente.</p><p><a href="index.php">Recarregar a página</a></p></body></html>';exit;}
 }return $p;}
function json($d,$c=200){http_response_code($c);header('Content-Type: application/json; charset=utf-8');header('Cache-Control: no-store');echo json_encode($d,JSON_UNESCAPED_UNICODE|JSON_HEX_TAG);exit;}
function cfg():array{$o=[];foreach(db()->query('SELECT chave,valor FROM config') as $r)$o[$r['chave']]=$r['valor'];return $o;}
function dados():array{return ['cfg'=>cfg(),
 'cursos'=>db()->query('SELECT id,nome,descricao,preco FROM cursos WHERE ativo=1 ORDER BY ordem,id')->fetchAll(),
 'avisos'=>db()->query('SELECT id,titulo,texto FROM avisos WHERE ativo=1 ORDER BY criado DESC,id DESC')->fetchAll()];}
