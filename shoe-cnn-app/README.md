# Shoe CNN Classification App

A full-stack web application for shoe image classification using a CNN model (MobileNetV2) with 81.23% accuracy.

## 🎯 Features

- **Real-time Image Classification**: Upload shoe images and get instant predictions
- **5 Shoe Categories**: Ballet Flat, Boat, Brogue, Clog, Sneaker
- **Confidence Scores**: See prediction confidence with visual bars
- **Top 3 Predictions**: View the most likely classifications
- **Drag & Drop Support**: Easy image upload interface
- **Responsive Design**: Works on desktop and mobile devices

## 🏗️ Architecture

- **Backend**: Flask API with TensorFlow Lite
- **Frontend**: React + Vite
- **Model**: MobileNetV2 (Two-phase fine-tuning)
- **Dataset**: 13.7k images across 5 shoe categories

## 📋 Prerequisites

- Python 3.13+
- Node.js 18+
- Windows Long Path Support enabled (see backend/INSTALLATION.md)

## 🚀 Setup Instructions

### Backend Setup

1. **Navigate to backend folder:**
   ```powershell
   cd backend
   ```

2. **Create virtual environment:**
   ```powershell
   python -m venv venv
   ```

3. **Activate virtual environment:**
   ```powershell
   .\venv\Scripts\activate
   ```

4. **Install dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```
   
   ⚠️ **If TensorFlow installation fails**, you need to enable Windows Long Path support first. See `backend/INSTALLATION.md` for detailed instructions.

5. **Run the Flask server:**
   ```powershell
   python app.py
   ```
   
   Backend will run on http://localhost:5000

### Frontend Setup

1. **Navigate to frontend folder:**
   ```powershell
   cd frontend
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Start development server:**
   ```powershell
   npm run dev
   ```
   
   Frontend will run on http://localhost:5173

## 🎮 Usage

1. **Start both servers** (backend and frontend)
2. **Open browser** to http://localhost:5173
3. **Upload a shoe image**:
   - Click the upload area OR
   - Drag and drop an image
4. **Click "Classify Shoe"**
5. **View results** with confidence scores and top predictions

## 📁 Project Structure

```
shoe-cnn-app/
├── backend/
│   ├── app.py                    # Flask API
│   ├── requirements.txt          # Python dependencies
│   ├── INSTALLATION.md          # Detailed setup guide
│   └── convert_model_to_pickle.py  # (Optional) Model converter
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ShoeClassifier.jsx
│   │   │   └── ShoeClassifier.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🤖 Model Information

- **Architecture**: MobileNetV2 (Transfer Learning)
- **Input Size**: 224x224x3
- **Training Approach**: Two-phase fine-tuning
  - Phase 1: Frozen base model (20 epochs)
  - Phase 2: Fine-tuned top layers (30 epochs)
- **Test Accuracy**: 81.23%
- **Model File**: `CNNModel/model/shoe_classifier.tflite` (9.83 MB)

## 📊 Shoe Categories

| Category | Emoji | Description |
|----------|-------|-------------|
| Ballet Flat | 🩰 | Flat, slip-on shoes |
| Boat | ⛵ | Casual deck shoes |
| Brogue | 👞 | Formal leather shoes |
| Clog | 🥿 | Backless slip-on shoes |
| Sneaker | 👟 | Athletic/casual shoes |

## 🛠️ API Endpoints

### `GET /`
Health check endpoint
```json
{
  "message": "Shoe CNN Classification API",
  "status": "running",
  "model_loaded": true,
  "tensorflow_available": true
}
```

### `POST /predict`
Classify shoe image

**Request**: multipart/form-data with `image` field

**Response**:
```json
{
  "prediction": "Sneaker",
  "confidence": 0.95,
  "top_3": [
    {"class": "Sneaker", "confidence": 0.95},
    {"class": "Boat", "confidence": 0.03},
    {"class": "Clog", "confidence": 0.01}
  ],
  "all_predictions": {
    "Ballet Flat": 0.005,
    "Boat": 0.03,
    "Brogue": 0.005,
    "Clog": 0.01,
    "Sneaker": 0.95
  }
}
```

### `GET /classes`
Get available shoe classes
```json
{
  "classes": ["Ballet Flat", "Boat", "Brogue", "Clog", "Sneaker"],
  "num_classes": 5
}
```

## 🐛 Troubleshooting

### Backend Issues

**TensorFlow installation fails:**
- Enable Windows Long Path support (see backend/INSTALLATION.md)
- Restart your computer after enabling
- Try: `pip install tensorflow` separately

**Model not found:**
- Check that `CNNModel/model/shoe_classifier.tflite` exists
- Verify the path in `app.py` is correct

### Frontend Issues

**CORS errors:**
- Make sure Flask backend is running on port 5000
- Check CORS is enabled in `app.py`

**npm install fails:**
- Try: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`, then reinstall

## 📝 License

This project is for educational purposes.

## 👨‍💻 Author

Sandeep Vaz

