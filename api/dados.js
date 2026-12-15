// Vercel Serverless: GET /api/dados — mesmos dados que php-api/dados.php (PHP/WAMP local)
// Com DATABASE_URL (Neon Postgres) lê da base; sem ela, usa lib/seed.json (instantâneo atual do site).
let seed = {};
try { seed = require('../lib/seed.json'); } catch (e) {
  try { seed = JSON.parse(require('fs').readFileSync(require('path').join(process.cwd(), 'lib', 'seed.json'), 'utf8')); }
  catch (e2) { seed = { cfg: {}, cursos: [], avisos: [] }; }
}

async function neon(query, params = []) {
  const url = process.env.DATABASE_URL;
  const host = new URL(url).hostname;
  const r = await fetch('https://' + host + '/sql', {
    method: 'POST',
    headers: { 'Neon-Connection-String': url, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, params }),
  });
  if (!r.ok) throw new Error('Neon HTTP ' + r.status);
  const j = await r.json();
  return j.rows || [];
}

function send(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}

module.exports = async (req, res) => {
  try {
    if (process.env.DATABASE_URL) {
      const [cfgRows, cursos, avisos] = await Promise.all([
        neon('SELECT chave, valor FROM config'),
        neon('SELECT id, nome, descricao, preco FROM cursos WHERE ativo = 1 ORDER BY ordem, id'),
        neon('SELECT id, titulo, texto FROM avisos WHERE ativo = 1 ORDER BY criado DESC, id DESC'),
      ]);
      const cfg = {};
      cfgRows.forEach(r => { cfg[r.chave] = r.valor; });
      return send(res, 200, { cfg, cursos, avisos });
    }
    return send(res, 200, seed);
  } catch (e) {
    return send(res, 200, seed); // nunca bloquear o site público por causa da base
  }
};
