(function () {
  const state = { muted: false, conversationHistory: [] };

  function getElements() {
    return {
      openBtn: document.getElementById('openAiTutor'),
      modal: document.getElementById('aiChatModal'),
      backdrop: document.getElementById('aiBackdrop'),
      panel: document.getElementById('aiPanel'),
      closeBtn: document.getElementById('closeAi'),
      messages: document.getElementById('aiMessages'),
      input: document.getElementById('aiInput'),
      sendBtn: document.getElementById('aiSend'),
      role: document.getElementById('aiRole'),
      phone: document.getElementById('contactPhone')
    };
  }

  const fallbackAiResponses = {
    english: [
      '📚 In English, remember to always use capital letters for proper nouns and the start of sentences!',
      '✍️ Good reading tip: Read the question carefully before finding your answer in the passage.',
      '📖 Grammar lesson: Verbs are action words like "run", "jump", and "read".',
      '🎯 Pro tip: Make a list of new words you learn and say them out loud 5 times!',
      '📝 Sentences must have a subject (who) and a verb (action). Example: "The cat runs."',
      '💬 Dialogue means when people talk to each other. Use quotation marks to show speech!',
      '✨ A noun is a person, place, or thing. Can you name 5 nouns?',
      '🔤 Adjectives describe nouns. Example: "The red ball" - red is the adjective!'
    ],
    maths: [
      '🔢 Mathematics tip: Always check your work by counting on your fingers!',
      '➕ Addition trick: Start with the larger number and count up!',
      '🔑 Remember: Subtraction is the opposite of addition.',
      '💡 Math lesson: A square has 4 equal sides and 4 corners.',
      '📐 Multiplication is repeated addition. 3×4 means 3+3+3+3 = 12',
      '➗ Division splits things equally. 12÷3 means 12 split into 3 groups = 4 each',
      '🔟 Place value: Ones, Tens, Hundreds. The first digit shows how many hundreds!',
      '📊 Even numbers end in 0,2,4,6,8. Odd numbers end in 1,3,5,7,9!'
    ],
    science: [
      '🌱 Science fact: Plants need water, sunlight, and soil to grow strong!',
      '⚙️ Machines help us do work more easily.',
      '🔬 Did you know? Simple machines like levers help us lift heavy things!',
      '🌍 Science is about understanding how things work in our world.',
      '🦴 Your body has 206 bones that help you move and stay strong!',
      '❤️ Your heart pumps blood around your body every second of every day!',
      '🌤️ Weather changes: sunny, rainy, windy, cloudy. It depends on temperature!',
      '🔥 Fire needs three things: fuel, heat, and oxygen. Without any one, no fire!'
    ],
    shona: [
      '🗣️ Tsumo: Traditional proverbs teach us important life lessons!',
      '💬 Madimikira are idioms that show clever use of language.',
      '📚 Shona language helps us connect with our culture and history.',
      '🎯 Pro tip: Listen to elders speak to learn proper Shona pronunciation.',
      '👂 Chivanhu means culture. Learning Shona connects you to your roots!',
      '🎤 Kufambira nenzira dzeseni means following the right path - wisdom from proverbs!',
      '📖 Nyakatarisa means respect. In Shona culture, respecting elders is important!',
      '💭 Zano means wisdom. What important wisdom have you learned today?'
    ],
    social: [
      '🏘️ Community members all work together to help each other!',
      '📜 History helps us understand how our community developed.',
      '👥 Every person in the community has an important role.',
      '🌍 Learning about our history makes us proud of our heritage.',
      '👨‍👩‍👧‍👦 A family is a group of people who love and support each other!',
      '🏛️ A government helps organize and protect a community.',
      '🌳 Environment is the air, water, land around us. We must protect it!',
      '❤️ Helping others and being kind makes our community stronger!'
    ],
    pe: [
      '🏃 Exercise keeps your body healthy and strong!',
      '🎨 Art helps us express our feelings and creativity.',
      '⚽ Sports teach us teamwork and fair play.',
      '💪 Regular physical activity helps you feel happy and energetic.',
      '🧘 Stretching before exercise keeps you safe and prevents injuries!',
      '🎭 Art can be drawing, painting, dancing, or making music!',
      '🏅 In sports, it\'s not about winning - it\'s about trying your best!',
      '🤝 Teamwork means working together. Great teams communicate!'
    ],
    default: [
      '🤖 Great question! I am here to help you learn.',
      '⭐ Keep asking questions — that is how you learn!',
      '💡 If you ask about a subject, I will give you a simple answer.',
      '🎯 Practice every day and you will improve step by step.',
      '📝 That is an interesting question! Keep exploring and learning more.',
      '✨ Remember, every question you ask helps you grow smarter!',
      '🎓 Curiosity is the first step to learning. Well done for asking!',
      '💪 You are doing great by asking questions and wanting to learn more!',
      '🚀 The more you learn, the more possibilities open up for you!',
      '🌟 Every expert was once a beginner. Keep practicing!'
    ]
  };

  function getFallbackAIReply(userMessage) {
    const message = userMessage.toLowerCase();
    if (message.includes('english') || message.includes('grammar') || message.includes('reading') || message.includes('write')) {
      const responses = fallbackAiResponses.english;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (message.includes('maths') || message.includes('math') || message.includes('add') || message.includes('subtract') || message.includes('number')) {
      const responses = fallbackAiResponses.maths;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (message.includes('science') || message.includes('plant') || message.includes('machine') || message.includes('grow')) {
      const responses = fallbackAiResponses.science;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (message.includes('shona') || message.includes('tsumo') || message.includes('madimikira') || message.includes('proverb') || message.includes('idiom')) {
      const responses = fallbackAiResponses.shona;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (message.includes('social') || message.includes('community') || message.includes('history') || message.includes('culture')) {
      const responses = fallbackAiResponses.social;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    if (message.includes('art') || message.includes('draw') || message.includes('pe') || message.includes('exercise') || message.includes('sport')) {
      const responses = fallbackAiResponses.pe;
      return responses[Math.floor(Math.random() * responses.length)];
    }
    const responses = fallbackAiResponses.default;
    return responses[Math.floor(Math.random() * responses.length)];
  }

  function createMessageBubble(role, text) {
    const bubble = document.createElement('div');
    bubble.style.marginBottom = '10px';
    bubble.style.padding = '10px 12px';
    bubble.style.borderRadius = '10px';
    bubble.style.maxWidth = '90%';
    bubble.style.lineHeight = '1.4';
    bubble.style.fontSize = '0.95rem';
    bubble.style.whiteSpace = 'pre-wrap';
    bubble.style.wordBreak = 'break-word';

    if (role === 'user') {
      bubble.style.background = '#4f46e5';
      bubble.style.color = '#fff';
      bubble.style.marginLeft = 'auto';
    } else {
      bubble.style.background = '#f3f4f6';
      bubble.style.color = '#111827';
      bubble.style.marginRight = 'auto';
    }

    bubble.innerHTML = `<strong>${role === 'user' ? 'You' : 'AI Tutor'}</strong><div style="margin-top:4px;">${text}</div>`;
    return bubble;
  }

  function appendMessage(role, text) {
    const elements = getElements();
    if (!elements.messages) return;
    elements.messages.appendChild(createMessageBubble(role, text));
    elements.messages.scrollTop = elements.messages.scrollHeight;
  }

  function speak(text) {
    if (state.muted || !('speechSynthesis' in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  function setBusy(isBusy) {
    const elements = getElements();
    if (elements.sendBtn) {
      elements.sendBtn.disabled = isBusy;
      elements.sendBtn.textContent = isBusy ? 'Thinking...' : 'Send';
    }
    if (elements.input) {
      elements.input.disabled = isBusy;
    }
  }

  async function sendMessage() {
    const elements = getElements();
    if (!elements.input) return;

    const text = elements.input.value.trim();
    if (!text) return;

    elements.input.value = '';
    appendMessage('user', text);
    setBusy(true);

    try {
      const role = elements.role?.value || 'learner';
      const phone = elements.phone?.value?.trim() || '';
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, role, phone })
      });
      if (!response.ok) {
        throw new Error('AI server responded with status ' + response.status);
      }
      const data = await response.json();
      const reply = data.reply || getFallbackAIReply(text);
      appendMessage('assistant', reply);
      if (!state.muted) speak(reply);
    } catch (error) {
      const fallbackReply = getFallbackAIReply(text);
      appendMessage('assistant', fallbackReply);
      console.error('AI request failed:', error);
    } finally {
      setBusy(false);
      elements.input.focus();
    }
  }

  function toggleSpeech() {
    state.muted = !state.muted;
    const button = document.getElementById('aiVoiceToggle');
    if (button) {
      button.textContent = state.muted ? '🔇 Voice off' : '🔊 Voice on';
    }
  }

  function openModal() {
    const elements = getElements();
    if (!elements.modal) return;
    elements.modal.classList.remove('hidden');
    elements.modal.style.display = 'flex';
    elements.modal.setAttribute('aria-hidden', 'false');
    elements.input?.focus();
  }

  function closeModal() {
    const elements = getElements();
    if (!elements.modal) return;
    elements.modal.classList.add('hidden');
    elements.modal.style.display = 'none';
    elements.modal.setAttribute('aria-hidden', 'true');
  }

  function ensureVoiceToggle() {
    const footer = document.querySelector('#aiChatModal .btn.primary')?.parentElement;
    if (!footer) return;
    if (document.getElementById('aiVoiceToggle')) return;

    const button = document.createElement('button');
    button.id = 'aiVoiceToggle';
    button.type = 'button';
    button.style.padding = '10px 12px';
    button.style.border = '1px solid #ddd';
    button.style.borderRadius = '8px';
    button.style.background = '#fff';
    button.style.cursor = 'pointer';
    button.textContent = '🔊 Voice on';
    button.addEventListener('click', toggleSpeech);
    footer.appendChild(button);
  }

  function init() {
    const elements = getElements();
    if (!elements.openBtn || !elements.modal) return;

    elements.openBtn.addEventListener('click', openModal);
    elements.closeBtn?.addEventListener('click', closeModal);
    elements.backdrop?.addEventListener('click', closeModal);
    elements.sendBtn?.addEventListener('click', sendMessage);
    elements.input?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        sendMessage();
      }
    });

    ensureVoiceToggle();
    appendMessage('assistant', 'Hello! I am your AI tutor. Ask me about Shona, English, maths, science, or any lesson and I will help you learn.');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
