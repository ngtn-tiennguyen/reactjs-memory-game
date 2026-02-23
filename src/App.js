import { useState } from "react";
import './App.css';
import MemoryGame from "./components/MemoryGame";

function App() {
  const [gameKey, setGameKey] = useState(0);

  const handleReset = () => {
    setGameKey(prev => prev + 1);
  };
  
  return (
    <div className="App">
      <button className="pixel-btn" onClick={handleReset}>
        Reset
      </button>

      <MemoryGame key={gameKey} />
    </div>
  );
}

export default App;
