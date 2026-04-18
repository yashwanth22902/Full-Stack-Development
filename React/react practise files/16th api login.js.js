import React, { useState } from 'react';
import './style.css'; // Ensure you have styles for tick and wrong mark if needed

function App() {
  const [uid, setUid] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState(null);

  // Define correct credentials
  const correctUid = 'user123';
  const correctPassword = 'pass123';

  const handleLogin = (event) => {
    event.preventDefault();
    
    if (uid === correctUid && password === correctPassword) {
      setFeedback('✔️'); // Tick mark
    } else {
      setFeedback('❌'); // Wrong mark
    }
  };

  return (
    <div className="App">
      <h1>Login Form</h1>
      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="uid">User ID:</label>
          <input
            type="text"
            id="uid"
            value={uid}
            onChange={(e) => setUid(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      {feedback && <div className="feedback">{feedback}</div>}
    </div>
  );
}

export default App;

 

