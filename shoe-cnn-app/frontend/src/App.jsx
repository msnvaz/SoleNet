import { useState } from 'react';
import './App.css';
import ShoeClassifier from './components/ShoeClassifier';
import ModelDetails from './components/ModelDetails';

function App() {
  const [showModelDetails, setShowModelDetails] = useState(false);
  return (
    <div className="App">
      <header className="app-header">
        <h1>SoleNet - Shoe Classification System.</h1>
        <p>Upload a shoe image to classify it using CNN (MobileNetV2)</p>
      </header>
      <main>
        {showModelDetails ? <ModelDetails /> : <ShoeClassifier />}
      </main>
      <footer className="app-footer" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem'}}>
        <p style={{margin: 0}}>Powered by TensorFlow Lite & MobileNetV2 | Accuracy: 81.23%</p>
        <button
          style={{padding: '0.5rem 1rem', fontSize: '1rem'}}
          onClick={() => setShowModelDetails((prev) => !prev)}
        >
          {showModelDetails ? 'Back to Classifier' : 'View Model Details'}
        </button>
      </footer>
    </div>
  );
}

export default App;
