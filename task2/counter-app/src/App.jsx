import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0); //Начальное значение 0

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <p>React acts as the view layer.</p>
    </div>
  );
  
}


export default App
