import React from 'react';
import './ModelDetails.css';

const modelInfo = {
  name: 'Shoe Classifier',
  architecture: 'MobileNetV2 (Transfer Learning)',
  classes: ['Ballet Flat', 'Boat', 'Brogue', 'Clog', 'Sneaker'],
  inputSize: '224x224',
  batchSize: 32,
  epochs: 50,
  description: `The Shoe Classifier model is designed to identify and categorize shoe images into five distinct types: Ballet Flat, Boat, Brogue, Clog, and Sneaker. 
It is built using transfer learning with the MobileNetV2 architecture, which is optimized for efficient performance on lightweight and mobile devices.

The training process was carried out in two main phases. In Phase 1, the pretrained convolutional layers of MobileNetV2 were kept frozen to leverage existing feature extraction capabilities, while only the new classification layers were trained on the custom shoe dataset. 
In Phase 2, the last 30 layers of MobileNetV2 were unfrozen and fine-tuned with a reduced learning rate to improve class separation and model precision.

All input images were resized to 224x224 pixels and normalized. Data augmentation techniques—such as random rotation, horizontal flipping, and zooming—were applied to increase generalization and robustness against overfitting. 
Training was performed for 50 epochs with a batch size of 32, using the Adam optimizer and categorical cross-entropy loss function.

Model performance was evaluated using metrics such as accuracy, validation loss, and a class-wise confusion matrix. The confusion matrix visualization highlights model strengths and misclassification patterns, while training history plots illustrate the accuracy and loss trends across both phases. 

The final model is exported in multiple formats (.keras and .tflite) to support deployment across server and mobile environments, ensuring adaptability for various production needs.`
};

export default function ModelDetails() {
  return (
    <div className="model-details">
      {/* Left: Artifacts Section */}
      <div className="model-details-left">
        <h2>Artifacts</h2>
        <div className="artifacts">
          <img src="/MobileNetV2_Final_confusion_matrix.png" alt="Confusion Matrix" />
          <img src="/MobileNetV2_Phase1_training_history.png" alt="Phase 1 Training History" />
          <img src="/MobileNetV2_Phase2_training_history.png" alt="Phase 2 Training History" />
        </div>
      </div>

      {/* Right: Model Information */}
      <div className="model-details-right">
        <h1>{modelInfo.name}</h1>
        <p><strong>Architecture:</strong> {modelInfo.architecture}</p>
        <p><strong>Classes:</strong> {modelInfo.classes.join(', ')}</p>
        <p><strong>Input Size:</strong> {modelInfo.inputSize}</p>
        <p><strong>Batch Size:</strong> {modelInfo.batchSize}</p>
        <p><strong>Epochs:</strong> {modelInfo.epochs}</p>

        <div className="description">
          <h2>Description</h2>
          <p style={{ whiteSpace: 'pre-line' }}>{modelInfo.description}</p>
        </div>
      </div>
    </div>
  );
}
