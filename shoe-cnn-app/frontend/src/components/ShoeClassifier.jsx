import { useState, useRef } from 'react';
import axios from 'axios';
import './ShoeClassifier.css';

const API_URL = 'http://localhost:5000';

const ShoeClassifier = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const shoeEmojis = {
    'Ballet Flat': '🩰',
    'Boat': '⛵',
    'Brogue': '👞',
    'Clog': '🥿',
    'Sneaker': '👟'
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }
      
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setPrediction(null);
      setError(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setPrediction(null);
      setError(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleClassify = async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedImage);

      const response = await axios.post(`${API_URL}/predict`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setPrediction(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to classify image. Make sure the backend is running.');
      console.error('Classification error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setPrediction(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return '#4caf50';
    if (confidence >= 0.6) return '#ff9800';
    return '#f44336';
  };

  return (
    <div className="shoe-classifier">
      <div className="classifier-container">
        {/* Upload Section */}
        <div className="upload-section">
          <div
            className="dropzone"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            {previewUrl ? (
              <div className="image-preview">
                <img src={previewUrl} alt="Selected shoe" />
              </div>
            ) : (
              <div className="upload-placeholder">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <p>Click or drag & drop an image</p>
                <span>PNG, JPG, JPEG (max 10MB)</span>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              style={{ display: 'none' }}
            />
          </div>

          <div className="button-group">
            <button
              className="btn btn-primary"
              onClick={handleClassify}
              disabled={!selectedImage || loading}
            >
              {loading ? 'Classifying...' : '🔍 Classify Shoe'}
            </button>
            {selectedImage && (
              <button className="btn btn-secondary" onClick={handleReset}>
                🔄 Reset
              </button>
            )}
          </div>

          {error && (
            <div className="error-message">
              <span>⚠️</span>
              <p>{error}</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        {prediction && (
          <div className="results-section">
            <h2>Classification Results</h2>
            
            <div className="main-prediction">
              <div className="prediction-icon">
                {shoeEmojis[prediction.prediction] || '👟'}
              </div>
              <div className="prediction-details">
                <h3>{prediction.prediction}</h3>
                <div className="confidence-bar">
                  <div
                    className="confidence-fill"
                    style={{
                      width: `${prediction.confidence * 100}%`,
                      backgroundColor: getConfidenceColor(prediction.confidence),
                    }}
                  />
                </div>
                <p className="confidence-text">
                  Confidence: {(prediction.confidence * 100).toFixed(2)}%
                </p>
              </div>
            </div>

            <div className="all-predictions">
              <h4>All Classes</h4>
              <div className="predictions-grid">
                {Object.entries(prediction.all_predictions).map(([className, conf]) => (
                  <div key={className} className="grid-item">
                    <span className="grid-emoji">{shoeEmojis[className] || '👟'}</span>
                    <span className="grid-class">{className}</span>
                    <span className="grid-conf">{(conf * 100).toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoeClassifier;
