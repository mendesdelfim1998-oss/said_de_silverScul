// Vercel Serverless: POST /api/enviar — mesma validação que php-api/enviar.php (PHP/WAMP local)
// Grava a inscrição no Neon (DATABASE_URL). Sem DATABASE_URL responde ok sem persistir (modo demonstração).
const ultimos = new Map(); // limite de 15s entre envios, por IP (não bloqueia outros utilizadores)

function ipDe(req) {
  const f = req.headers['x-forwarded-for'] || req.headers['x-real-ip'] || '';
  const s = Array.isArray(f) ? f.join(',') : String(f);
  return (s.split(',')[0] || '').trim() || (req.socket && req.socket.remoteAddress) || 'anon';
}

function limitado(ip) {
  const agora = Date.now();
  for (const [k, t] of ultimos) { if (agora - t >= 15000) ultimos.delete(k); }
  const t = ultimos.get(ip);
  return !!t && agora - t < 15000;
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
  return r.json();
}

function send(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

function lerBody(req) {
  return new Promise(resolve => {
    if (req.body && typeof req.body === 'object') return resolve(req.body);
    let data = '';
    req.on('data', c => { data += c; });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

module.exports = async (req, res) => {
  if ((req.method || 'GET') !== 'POST') return send(res, 405, { erro: 'metodo' });
  const i = await lerBody(req);
  if (i.site) return send(res, 200, { ok: true }); // honeypot, como no PHP
  const t = i.tipo === 'visita' ? 'visita' : 'matricula';
  const nome = String(i.nome || '').trim();
  const tel = String(i.telefone || '').trim();
  if (nome.length < 3 || nome.length > 150 || !/^[0-9+()\s-]{6,40}$/.test(tel))
    return send(res, 422, { erro: 'Verifique o nome e o telefone.' });
  const email = String(i.email || '').trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return send(res, 422, { erro: 'Email inválido.' });
  let d = null, h = null;
  if (t === 'visita') {
    d = i.data || ''; h = i.hora || '';
    const hoje = new Date().toISOString().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d < hoje || !/^\d{2}:\d{2}$/.test(h))
      return send(res, 422, { erro: 'Escolha uma data (a partir de hoje) e uma hora.' });
  }
  const ip = ipDe(req);
  if (limitado(ip)) return send(res, 429, { erro: 'Aguarde alguns segundos antes de enviar de novo.' });
  ultimos.set(ip, Date.now());
  if (!process.env.DATABASE_URL) return send(res, 200, { ok: true, guardado: false });
  try {
    await neon(
      'INSERT INTO inscricoes(tipo,nome,telefone,email,curso,data_visita,hora_visita,mensagem) VALUES($1,$2,$3,$4,$5,$6,$7,$8)',
      [t, nome, tel, email, String(i.curso || '').trim().slice(0, 120), d, h, String(i.mensagem || '').trim().slice(0, 1000)]
    );
    return send(res, 200, { ok: true });
  } catch (e) {
    return send(res, 503, { erro: 'Base de dados temporariamente indisponível. Tente mais tarde.' });
  }
};
