import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import Header from './Header';
import Counter from './Counter';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <Header title="Debug App" />
      <Counter count={count} onIncrement={() => setCount(count + 1)} />
    </div>
  );
}


export default App;
