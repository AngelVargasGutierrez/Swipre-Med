/**
 * Sugerencias farmacéuticas vía Google Gemini API.
 * Requiere GEMINI_API_KEY en backend/.env
 */

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
const GEMINI_TIMEOUT_MS = Number(process.env.GEMINI_TIMEOUT_MS) || 15000;

async function fetchGemini(url, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(`Gemini no respondió en ${GEMINI_TIMEOUT_MS / 1000}s`);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

function parseJsonArray(text) {
  let raw = (text || '').trim();
  raw = raw.replace(/```json/g, '').replace(/```/g, '').trim();
  const jsonBlock = raw.match(/\[[\s\S]*\]/);
  let toParse = jsonBlock ? jsonBlock[0] : raw;
  
  try {
    const parsed = JSON.parse(toParse);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (err) {
    // Si esta truncado, intentamos forzar el cierre
    try {
      if (toParse.lastIndexOf('}') < toParse.lastIndexOf('"')) {
        toParse += '"}';
      }
      if (toParse.lastIndexOf(']') < toParse.lastIndexOf('}')) {
        toParse += ']';
      }
      const repa = JSON.parse(toParse);
      return Array.isArray(repa) ? repa : [];
    } catch(e) {
      console.error('[Gemini JSON Parse Error]:', err.message, 'Raw:', raw.substring(0, 200));
      return []; // Devolver vacio para no colapsar la app
    }
  }
}

async function generarSugerenciasFarmaceuticas(query) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY no está configurada en backend/.env');
  }

  const q = String(query || '').trim();
  if (q.length < 2) return [];

  const prompt = `Eres un farmacéutico experto y logístico. El usuario busca medicamentos con el texto: "${q}".

Devuelve ÚNICAMENTE un arreglo JSON válido (máximo 6 objetos) con sugerencias de medicamentos (principio activo, concentración y forma si aplica) y datos logísticos para registro en sistema.
Cada objeto debe tener exactamente estas claves:
- "nombre" (string, nombre completo estandarizado en español)
- "categoria" (string, categoría terapéutica)
- "laboratorio" (string, laboratorio fabricante más común o 'Genérico')
- "stock_minimo" (number, un valor prudente recomendado entre 10 y 100 según el tipo de medicamento)
- "fuente" (string, siempre "Gemini IA")

No uses markdown. No agregues texto fuera del JSON. Ejemplo de formato:
[{"nombre":"Paracetamol 500 mg Tableta","categoria":"Analgésicos","laboratorio":"Genérico","stock_minimo":50,"fuente":"Gemini IA"}]`;

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetchGemini(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 1024,
        responseMimeType: 'application/json',
      },
    }),
  });

  const body = await response.json();

  if (!response.ok) {
    let msg = body?.error?.message || `Gemini HTTP ${response.status}`;
    if (msg.includes('not found') || msg.includes('supported')) {
      try {
        const listResp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
        const listData = await listResp.json();
        const available = listData.models.filter(m => m.supportedGenerationMethods?.includes('generateContent')).map(m => m.name.replace('models/', '')).join(', ');
        msg += ` (Modelos que soporta tu API Key: ${available})`;
      } catch (e) {}
    }
    throw new Error(msg);
  }

  const text =
    body?.candidates?.[0]?.content?.parts?.[0]?.text ||
    body?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') ||
    '';

  if (!text) throw new Error('Gemini no devolvió contenido');

  const items = parseJsonArray(text)
    .filter(x => x && typeof x.nombre === 'string')
    .map(x => ({
      nombre: x.nombre.trim(),
      categoria: (x.categoria || 'General').trim(),
      laboratorio: (x.laboratorio || 'Laboratorio Genérico').trim(),
      stock_minimo: Number(x.stock_minimo) || 20,
      fuente: 'Gemini IA',
    }))
    .slice(0, 6);

  return items;
}

async function generarVariantesFarmaceuticas(nombreBase) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY no está configurada en backend/.env');
  }

  const base = String(nombreBase || '').trim();
  if (base.length < 1) return [];

  const prompt = `Eres un farmacéutico experto. El usuario escribe en un buscador letra por letra: "${base}".

Devuelve ÚNICAMENTE un arreglo JSON (máximo 10 objetos) con modelos/presentaciones farmacéuticas DISTINTAS y SIN REPETIR que:
- correspondan al principio activo o nombre comercial que el usuario está escribiendo, o
- contengan "${base}" en el nombre del medicamento.

Cada "nombre" debe ser el nombre completo de la opción en el listado, incluyendo concentración y forma farmacéutica (tableta, cápsula, jarabe, solución, suspensión, gotas, inyectable, etc.).
Ejemplos: "Paracetamol 500 mg Tableta", "Paracetamol Jarabe 120 mg/5 mL", "Ibuprofeno 400 mg Cápsula".

Cada objeto:
- "nombre" (string, nombre descriptivo único para mostrar en un combobox)
- "categoria" (string)
- "presentacion" (string, forma y concentración resumida)
- "fuente" (string, "Gemini IA")

Solo JSON, sin markdown.`;

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetchGemini(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.25,
        maxOutputTokens: 1536,
        responseMimeType: 'application/json',
      },
    }),
  });

  const body = await response.json();
  if (!response.ok) {
    let msg = body?.error?.message || `Gemini HTTP ${response.status}`;
    if (msg.includes('not found') || msg.includes('supported')) {
      try {
        const listResp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
        const listData = await listResp.json();
        const available = listData.models.filter(m => m.supportedGenerationMethods?.includes('generateContent')).map(m => m.name.replace('models/', '')).join(', ');
        msg += ` (Modelos que soporta tu API Key: ${available})`;
      } catch (e) {}
    }
    throw new Error(msg);
  }

  const text =
    body?.candidates?.[0]?.content?.parts?.[0]?.text ||
    body?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') ||
    '';

  if (!text) throw new Error('Gemini no devolvió variantes');

  return parseJsonArray(text)
    .filter(x => x && typeof x.nombre === 'string')
    .map(x => ({
      nombre: x.nombre.trim(),
      categoria: (x.categoria || 'General').trim(),
      presentacion: (x.presentacion || x.nombre).trim(),
      fuente: 'Gemini IA',
    }))
    .slice(0, 8);
}

module.exports = { generarSugerenciasFarmaceuticas, generarVariantesFarmaceuticas };
