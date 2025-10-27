import pickle
import tensorflow as tf
from tensorflow import keras
import numpy as np

# Load the trained Keras model
model = keras.models.load_model('../CNNModel/model/final_shoe_classifier.keras')

print("Model loaded successfully!")
print(f"Model input shape: {model.input_shape}")
print(f"Model output shape: {model.output_shape}")

# Save the model using pickle
with open('shoe_model.pkl', 'wb') as f:
    pickle.dump(model, f)

print("Model saved as shoe_model.pkl successfully!")

# Verify by loading the pickle file
with open('shoe_model.pkl', 'rb') as f:
    loaded_model = pickle.load(f)

print("Model loaded from pickle successfully!")
print("Conversion complete!")
