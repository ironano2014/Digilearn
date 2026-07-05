const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

function buildFallbackReply(message, role) {
  const text = (message || '').toLowerCase();
  if (text.includes('shona')) {
    return role === 'teacher'
      ? 'Mudzidzisi ane mutsa: shandisa mutauro weShona unoratidza kukosha kwechikoro, tsika, uye tsumo. Rega ndikupe muenzaniso wakapfava.'
      : 'Shona rinogona kukudzidzisa nezve tsumo, madimikira, uye kuverenga. Ndiri pano kuti ndikubatsire nemibvunzo uye mazano.';
  }
  if (text.includes('math') || text.includes('number') || text.includes('add') || text.includes('subtract')) {
    return role === 'teacher'
      ? 'Sezvo mudzidzisi, ndinokuratidza nzira yakajeka: verenga chinyorwa, shandisa mifananidzo, uye tarisa mhinduro yako zvakare.'
      : 'Tinogona kuverenga pamwechete. Kana uine mubvunzo pamusoro penhamba, ndinokubatsira nhanho ne nhanho.';
  }
  if (text.includes('science')) {
    return role === 'teacher'
      ? 'Sezvo mudzidzisi, ndinokuratidza zvidzidzo zveScience zvine mienzaniso yepasi rose uye yezvikoro zvemutemo.'
      : 'Science inobatsira kudzidza nezvezvinhu zvinotipa upenyu. Ndiri pano kukubatsira kuti unzwisise zviri nyore.';
  }
  if (text.includes('english')) {
    return role === 'teacher'
      ? 'Sezvo mudzidzisi, ndinokurudzira kushandisa mitauro yakanaka, kuverenga kwakakwana, uye kunyora mibvunzo yakatsetseka.'
      : 'English rinogona kuve riri nyore kana ukadzidza mazwi matsva uye uchiverenga mibvunzo nemoyo murefu.';
  }
  return role === 'teacher'
    ? 'Ndinokubatsira semudzidzisi. Nditaurire pamusoro pechidzidzo chauri kudzidza, uye ndichakupa rumwe rubatsiro rwakajeka.'
    : 'Ndine mufaro kukubatsira. Nditaurire zvimwe nezve chidzidzo chauri kudzidza, uye ndichakupa mhinduro iri nyore kunzwisisa.';
}

async function askOpenAI(message, role) {
  const apiKey = process.env.OPENAI_API_KEY || process.env.GPT_API_KEY;
  if (!apiKey) {
    return buildFallbackReply(message, role);
  }

  const systemPrompt = role === 'teacher'
    ? 'You are a warm, encouraging primary-school teacher for Zimbabwean learners. Answer in clear simple English, and when helpful include a short Shona explanation.'
    : 'You are a friendly AI tutor for young learners. Explain simply, encourage the learner, and keep answers short and clear.';

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.7,
      max_tokens: 220,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ]
    })
  });

  const payload = await response.json();
  return payload?.choices?.[0]?.message?.content?.trim() || buildFallbackReply(message, role);
}

app.post('/api/ai', async (req, res) => {
  const { message = '', role = 'learner', phone = '' } = req.body || {};
  try {
    const reply = await askOpenAI(message, role);
    res.json({ reply, role, phone });
  } catch (error) {
    res.status(500).json({ reply: buildFallbackReply(message, role), error: 'AI request failed' });
  }
});

app.post('/api/teacher', async (req, res) => {
  const { message = '', role = 'teacher', name = 'Learner' } = req.body || {};
  try {
    const reply = await askOpenAI(`A learner named ${name} asked: ${message}`, role);
    res.json({ reply, role, name });
  } catch (error) {
    res.status(500).json({ reply: buildFallbackReply(message, role), error: 'Teacher request failed' });
  }
});

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`DIGILEARN server listening on port ${PORT}`);
});
