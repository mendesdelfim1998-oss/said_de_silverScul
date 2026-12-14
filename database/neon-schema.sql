-- Silver School — esquema PostgreSQL para Neon (usado pelas Serverless Functions na Vercel)
-- Correr uma vez no SQL Editor do Neon (https://console.neon.tech).
CREATE TABLE IF NOT EXISTS config (chave VARCHAR(40) PRIMARY KEY, valor TEXT);
CREATE TABLE IF NOT EXISTS cursos (id SERIAL PRIMARY KEY, nome VARCHAR(120) NOT NULL, descricao TEXT, preco VARCHAR(60) DEFAULT '', ordem INT DEFAULT 0, ativo SMALLINT DEFAULT 1);
CREATE TABLE IF NOT EXISTS avisos (id SERIAL PRIMARY KEY, titulo VARCHAR(160) NOT NULL, texto TEXT, ativo SMALLINT DEFAULT 1, criado TIMESTAMPTZ DEFAULT now());
CREATE TABLE IF NOT EXISTS inscricoes (id SERIAL PRIMARY KEY, tipo VARCHAR(20) NOT NULL, nome VARCHAR(150) NOT NULL, telefone VARCHAR(40) NOT NULL, email VARCHAR(150) DEFAULT '', curso VARCHAR(120) DEFAULT '', data_visita DATE NULL, hora_visita TIME NULL, mensagem TEXT, estado VARCHAR(20) DEFAULT 'novo', criado TIMESTAMPTZ DEFAULT now());
CREATE INDEX IF NOT EXISTS idx_inscricoes_estado ON inscricoes(estado);
CREATE INDEX IF NOT EXISTS idx_inscricoes_criado ON inscricoes(criado);

INSERT INTO config(chave,valor) VALUES
('t1','Aprenda línguas e informática com método e rigor.'),
('t2','Centro de Formação Linguística Silver School: Português, Francês, Inglês e Informática. Ensinar com amor, rigor e transparência.'),
('end',''),('tel','+245 956 174 134'),('whatsapp','+245 956 174 134'),('email','mendesdelfim1998@gmail.com'),('hor',''),
('fb','https://www.facebook.com/photo/?fbid=122117880776882391&set=pb.61576471738489.-2207520000'),
('tiktok','https://www.tiktok.com/search?q=Silver%20School'),
('youtube','https://www.youtube.com/results?search_query=Silver+School')
ON CONFLICT (chave) DO NOTHING;

INSERT INTO cursos(nome,descricao,ordem) SELECT * FROM (VALUES
('Português','Leitura, escrita e comunicação para todos os níveis.',1),
('Francês','Do básico à conversação, com foco em situações reais.',2),
('Inglês','Fala, compreensão e escrita para estudo e trabalho.',3),
('Informática','Word, Excel, internet e competências digitais.',4)
) AS v(nome,descricao,ordem) WHERE NOT EXISTS (SELECT 1 FROM cursos);

INSERT INTO avisos(titulo,texto) SELECT 'Matrículas abertas','Faça o seu pedido online ou agende uma visita à escola.'
WHERE NOT EXISTS (SELECT 1 FROM avisos);
