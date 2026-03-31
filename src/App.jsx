import { useState } from 'react';

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [responseText, setResponseText] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedPrompt = prompt.trim();
    if (!trimmedPrompt) {
      setError('Please enter a prompt.');
      setResponseText('');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const result = await fetch('/api/agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt: trimmedPrompt })
      });

      const data = await result.json();

      if (!result.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setResponseText(data.outputText || 'No response generated.');
    } catch (requestError) {
      setResponseText('');
      setError(requestError.message || 'Failed to get response.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <h1>AI Agent MVP</h1>
        <p className="subtitle">Ask a question and get a response from your backend agent.</p>

        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="prompt">Your prompt</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Example: Give me three ideas for a product launch email."
            rows={6}
            disabled={isLoading}
          />

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Thinking...' : 'Send'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        <section className="response">
          <h2>Response</h2>
          <div className="responseBox">
            {responseText ? responseText : 'No response yet.'}
          </div>
        </section>
      </section>
    </main>
  );
}
