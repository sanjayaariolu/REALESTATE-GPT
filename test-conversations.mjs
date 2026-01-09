import dotenv from 'dotenv';
dotenv.config();

const base = 'http://localhost:' + (process.env.PORT || 5001) + '/api/conversations';

try {
  // Create a conversation with initial user message
  let res = await fetch(base, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [ { role: 'user', content: 'Hello, show me 2BHK under 50 lakh' } ] })
  });
  const created = await res.json();
  console.log('Create:', created);
  const convId = created?.conversation?._id;

  // Append a followup message
  if (convId) {
    res = await fetch(`${base}/${convId}/messages`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: { role: 'assistant', content: 'Here are matching listings...' } })
    });
    console.log('Append:', await res.json());

    // Retrieve it
    res = await fetch(`${base}/${convId}`);
    console.log('Get:', await res.json());
  }

  // List conversations
  res = await fetch(base);
  console.log('List:', await res.json());
} catch (err) {
  console.error('Test failed:', err);
}
