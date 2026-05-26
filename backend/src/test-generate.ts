async function testGenerate() {
  try {
    const res = await fetch('http://localhost:3001/api/blueprint/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        idea: 'a simple blog',
        projectName: 'BlogApp',
        subscriptions: 'free'
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    console.log('Success! Blueprint generated.');
  } catch (error: any) {
    console.error('Error:', error.message);
  }
}

testGenerate();
