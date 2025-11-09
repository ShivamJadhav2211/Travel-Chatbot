// Funky Floating Travel Chatbot Logic with OpenRouter API

const OPENROUTER_API_KEY = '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';

async function fetchAIResponse(userMsg) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
      model: 'openai/gpt-3.5-turbo',
      messages: [
        { role: 'system', content: "You are TravelBot, a friendly travel assistant. Be concise, helpful, and a little playful." },
        { role: 'user', content: userMsg }
      ]
                })
            });
  if (!res.ok) throw new Error('API error');
  const data = await res.json();
  return data.choices[0].message.content.trim();
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('funkyChatbotBtn');
  const windowDiv = document.getElementById('funkyChatbotWindow');
  const closeBtn = document.getElementById('closeFunkyChatbot');
  const form = document.getElementById('funkyChatbotForm');
  const input = document.getElementById('funkyChatbotInput');
  const messages = document.getElementById('funkyChatbotMessages');

  btn.addEventListener('click', () => {
    windowDiv.style.display = 'flex';
    input.focus();
  });
  closeBtn.addEventListener('click', () => {
    windowDiv.style.display = 'none';
  });

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const userMsg = input.value.trim();
    if (!userMsg) return;
    addMessage(userMsg, 'user');
    input.value = '';
    addMessage('TravelBot is typing...', 'bot');
    messages.scrollTop = messages.scrollHeight;
    try {
      const aiReply = await fetchAIResponse(userMsg);
      messages.removeChild(messages.lastChild);
      addMessage(aiReply, 'bot');
    } catch (err) {
      messages.removeChild(messages.lastChild);
      addMessage(getTravelBotResponse(userMsg), 'bot');
    }
  });

  function addMessage(text, who) {
    const div = document.createElement('div');
    div.className = 'funky-chatbot-msg ' + who;
    if (who === 'bot') {
      div.innerHTML = '🤖 ' + formatBotMessage(text);
    } else {
      div.innerHTML = '🧑 ' + text;
    }
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  // Format bot message: each point on a new line
  function formatBotMessage(text) {
    // Detect lines that look like points
    const lines = text.trim().split('\n');
    const isPointList = lines.length > 1 && lines.every(line =>
      /^[-*•]\s+/.test(line) || /^\d+\.\s+/.test(line)
    );
    if (isPointList) {
      // Each point on a new line
      return lines.map(line => line.replace(/^[-*•]\s+|^\d+\.\s+/, '')).join('<br>');
    }
    // Otherwise, return as paragraph(s)
    return text.split('\n').map(p => `<p>${p}</p>`).join('');
  }

  // Fallback local response
  function getTravelBotResponse(msg) {
    msg = msg.toLowerCase();
    if (msg.includes('hello') || msg.includes('hi')) return "Hey there! 🕺 I'm TravelBot, your travel sidekick!";
    if (msg.includes('suggest') || msg.includes('what should i do')) return "Let me check your travel plans... 🗺️ You should see a list of suggested activities above!";
    if (msg.includes('budget')) return "Your travel budget is calculated automatically in the Travel Summary. Stay within budget, stay funky! 💰";
    if (msg.includes('destination') || msg.includes('where to go')) return "Your travel destinations are shown in your Travel Summary. Need a suggestion? 🌍";
    if (msg.includes('itinerary')) return "Try a city tour or a beach day! Want a full itinerary?";
    if (msg.includes('thank')) return "You're welcome! Keep it groovy! ✨";
    if (msg.includes('travel plan')) return "Your travel plan is tailored to your preferences. Check the Travel Planner for details! 🧳";
    if (msg.includes('bye')) return "See ya! Stay funky and travel well! 👋";
    // Default
    return "I'm here to help with travel plans, destinations, and itineraries! Ask me anything, or just say 'suggest' to see what you need to do! 🛒";
  }
}); 