# SoleNet

SoleNet is an end-to-end AI-powered shoe classification system. It leverages deep learning and modern web technologies to provide real-time shoe type predictions from images.

## Features
- Custom Convolutional Neural Network (CNN) and fine-tuned MobileNetV2 for shoe classification
- Dataset pipeline using TFRecords for efficient training, validation, and testing
- Full-stack web application: React frontend and Python Flask backend
- Model conversion and deployment in Keras and TensorFlow Lite formats
- User-friendly interface for uploading images and viewing predictions

## Project Structure
```
CNNModel/
    ShoeClassifyCNN.ipynb
    model/
        best_MobileNetV2_Phase1.keras
        best_MobileNetV2_Phase2.keras
        final_shoe_classifier.keras
        shoe_classifier.tflite
shoe-cnn-app/
    backend/
        app.py
        convert_model_to_pickle.py
        requirements.txt
    frontend/
        index.html
        package.json
        vite.config.js
        src/
            App.jsx
            components/
ShoesDataset/
    TFRecords/
    Train/
    Valid/
```

## Installation

### Backend
1. Navigate to `shoe-cnn-app/backend`
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the Flask server:
   ```bash
   python app.py
   ```

### Frontend
1. Navigate to `shoe-cnn-app/frontend`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Usage
- Open the frontend in your browser
- Upload a shoe image
- View the predicted shoe type instantly

## Model Training
- Use the Jupyter notebook in `CNNModel/ShoeClassifyCNN.ipynb` for training and evaluation
- Models are saved in `CNNModel/model/`

## Dataset
- Organized in `ShoesDataset/` with separate folders for training, validation, and testing
- TFRecords are used for efficient data loading

## Technologies Used
- Python, TensorFlow, Keras
- React, Vite
- Flask

## License
MIT

## Acknowledgements
- TensorFlow and Keras for deep learning
- React and Flask for web development

---

**SoleNet** demonstrates practical machine learning, computer vision, and full-stack development for real-world AI applications.