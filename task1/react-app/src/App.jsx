import { useState } from 'react'; // Используем хук состояния

function App() {
  // Декларативный стиль: описываем состояние, а не шаги
  conts [isHighlighted, setHighlighted] = useState(false);

  return (
    <div style={{ padding: '20px'}}>
      <h1>Lab 1.1: Declarative Approach</h1>
      <button onClick={() => setIsHighlighted(!isHighlighted)}>
        Toggle Highlight
      </button>
      {/* Классзависит от состояния. React сам обновит DOM */}
      <p style={{ backgroundColor: isHighlighted ? 'yellow' : 'transparent'}}>
        React управляет отобрадением через состояние.
      </p>
    </div>
  );
}

export default App;