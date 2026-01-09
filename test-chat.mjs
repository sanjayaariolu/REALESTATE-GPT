import dotenv from 'dotenv';
dotenv.config();

try {
  const res = await fetch('http://localhost:' + (process.env.PORT || 5001) + '/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'Typical price for 2-bedroom downtown?' })
  });
  const data = await res.json();
  console.log('Response:', data);
} catch (err) {
  console.error('Error:', err.message || err);
}
