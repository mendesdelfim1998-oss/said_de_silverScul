CREATE DATABASE IF NOT EXISTS silver_school_site CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE silver_school_site;
CREATE TABLE IF NOT EXISTS usuarios(id INT AUTO_INCREMENT PRIMARY KEY,nome VARCHAR(100) NOT NULL,email VARCHAR(150) NOT NULL UNIQUE,senha_hash VARCHAR(255) NOT NULL,criado TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS cursos(id INT AUTO_INCREMENT PRIMARY KEY,nome VARCHAR(120) NOT NULL,descricao TEXT,preco VARCHAR(60) DEFAULT '',ordem INT DEFAULT 0,ativo TINYINT(1) DEFAULT 1);
CREATE TABLE IF NOT EXISTS avisos(id INT AUTO_INCREMENT PRIMARY KEY,titulo VARCHAR(160) NOT NULL,texto TEXT,ativo TINYINT(1) DEFAULT 1,criado TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS config(chave VARCHAR(40) PRIMARY KEY,valor TEXT);
CREATE TABLE IF NOT EXISTS inscricoes(id INT AUTO_INCREMENT PRIMARY KEY,tipo ENUM('matricula','visita') NOT NULL,nome VARCHAR(150) NOT NULL,telefone VARCHAR(40) NOT NULL,email VARCHAR(150) DEFAULT '',curso VARCHAR(120) DEFAULT '',data_visita DATE NULL,hora_visita TIME NULL,mensagem TEXT,estado ENUM('novo','contactado','concluido') DEFAULT 'novo',criado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,INDEX(estado),INDEX(criado));
INSERT IGNORE INTO config(chave,valor) VALUES
('t1','Aprenda línguas e informática com método e rigor.'),
('t2','Centro de Formação Linguística Silver School: Português, Francês, Inglês e Informática. Ensinar com amor, rigor e transparência.'),
('end',''),('tel','+245 956 174 134'),('whatsapp','+245 956 174 134'),('email','mendesdelfim1998@gmail.com'),('hor',''),
('fb','https://www.facebook.com/photo/?fbid=122117880776882391&set=pb.61576471738489.-2207520000'),('tiktok','https://www.tiktok.com/search?q=Silver%20School'),('youtube','https://www.youtube.com/results?search_query=Silver+School'),
('ig','https://www.instagram.com/explore/search/keyword/?q=Silver%20School');
INSERT INTO cursos(nome,descricao,ordem) SELECT * FROM (SELECT 'Português' a,'Leitura, escrita e comunicação para todos os níveis.' b,1 c UNION SELECT 'Francês','Do básico à conversação, com foco em situações reais.',2 UNION SELECT 'Inglês','Fala, compreensão e escrita para estudo e trabalho.',3 UNION SELECT 'Informática','Word, Excel, internet e competências digitais.',4) x WHERE NOT EXISTS(SELECT 1 FROM cursos);
INSERT INTO avisos(titulo,texto) SELECT 'Matrículas abertas','Faça o seu pedido online ou agende uma visita à escola.' WHERE NOT EXISTS(SELECT 1 FROM avisos);
