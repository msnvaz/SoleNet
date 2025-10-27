from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from PIL import Image
import io
import os

# Try to import tensorflow, if it fails, provide instructions
try:
    import tensorflow as tf
    MODEL_AVAILABLE = True
except ImportError as e:
    print("Warning: TensorFlow not installed properly.")
    print("Please enable Windows Long Path support and reinstall TensorFlow.")
    MODEL_AVAILABLE = False

app = Flask(__name__)
CORS(app)

# Model path - using TFLite model for better compatibility
MODEL_PATH = r'c:\Sandeep\IS\ShoeCNN\CNNModel\model\shoe_classifier.tflite'

# Load TFLite model
interpreter = None
if MODEL_AVAILABLE and os.path.exists(MODEL_PATH):
    try:
        interpreter = tf.lite.Interpreter(model_path=MODEL_PATH)
        interpreter.allocate_tensors()
        
        # Get input and output details
        input_details = interpreter.get_input_details()
        output_details = interpreter.get_output_details()
        
        print(f"✓ TFLite model loaded successfully from {MODEL_PATH}")
        print(f"Model input shape: {input_details[0]['shape']}")
        print(f"Model output shape: {output_details[0]['shape']}")
    except Exception as e:
        print(f"Error loading model: {e}")
        interpreter = None
else:
    if not MODEL_AVAILABLE:
        print("TensorFlow not available - model cannot be loaded")
    else:
        print(f"Model file not found at {MODEL_PATH}")

# Define your shoe classes based on the training data
# Class mapping from notebook: {'Ballet Flat': 0, 'Boat': 1, 'Brogue': 2, 'Clog': 3, 'Sneaker': 4}
SHOE_CLASSES = [
    'Ballet Flat',
    'Boat',
    'Brogue',
    'Clog',
    'Sneaker'
]

def preprocess_image(image_bytes):
    """Preprocess the image for model prediction"""
    # Open image
    img = Image.open(io.BytesIO(image_bytes))
    
    # Convert to RGB if necessary
    if img.mode != 'RGB':
        img = img.convert('RGB')
    
    # Resize to model input size (224x224 for MobileNetV2)
    img = img.resize((224, 224))
    
    # Convert to numpy array
    img_array = np.array(img)
    
    # Normalize pixel values (same as during training)
    img_array = img_array / 255.0
    
    # Add batch dimension
    img_array = np.expand_dims(img_array, axis=0)
    
    return img_array

@app.route('/')
def home():
    return jsonify({
        'message': 'Shoe CNN Classification API',
        'status': 'running',
        'model_loaded': interpreter is not None,
        'tensorflow_available': MODEL_AVAILABLE
    })

@app.route('/predict', methods=['POST'])
def predict():
    if interpreter is None:
        return jsonify({
            'error': 'Model not loaded. Please check server logs.',
            'tensorflow_available': MODEL_AVAILABLE
        }), 500
    
    try:
        # Check if image file is in request
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Read image bytes
        image_bytes = file.read()
        
        # Preprocess image
        processed_image = preprocess_image(image_bytes)
        
        # Get input and output tensors
        input_details = interpreter.get_input_details()
        output_details = interpreter.get_output_details()
        
        # Set input tensor
        interpreter.set_tensor(input_details[0]['index'], processed_image.astype(np.float32))
        
        # Run inference
        interpreter.invoke()
        
        # Get output tensor
        predictions = interpreter.get_tensor(output_details[0]['index'])
        
        # Get predicted class
        predicted_class_idx = np.argmax(predictions[0])
        confidence = float(predictions[0][predicted_class_idx])
        
        # Get top 3 predictions
        top_3_idx = np.argsort(predictions[0])[-3:][::-1]
        top_3_predictions = [
            {
                'class': SHOE_CLASSES[idx] if idx < len(SHOE_CLASSES) else f'Class {idx}',
                'confidence': float(predictions[0][idx])
            }
            for idx in top_3_idx
        ]
        
        return jsonify({
            'prediction': SHOE_CLASSES[predicted_class_idx] if predicted_class_idx < len(SHOE_CLASSES) else f'Class {predicted_class_idx}',
            'confidence': confidence,
            'top_3': top_3_predictions,
            'all_predictions': {
                SHOE_CLASSES[i] if i < len(SHOE_CLASSES) else f'Class {i}': float(predictions[0][i])
                for i in range(len(predictions[0]))
            }
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/classes', methods=['GET'])
def get_classes():
    return jsonify({
        'classes': SHOE_CLASSES,
        'num_classes': len(SHOE_CLASSES)
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
