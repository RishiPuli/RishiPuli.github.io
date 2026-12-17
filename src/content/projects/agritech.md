---
title: 'AgriTech — AI Plant Disease Detection System'
shortTitle: 'AgriTech'
tagline: 'EfficientNetB0 leaf pathology classifier with OpenCV HSV LeafSegmenter, Flask REST API, and Plotly diagnostic analytics.'
category: 'Computer Vision'
date: 'May 2025 – Sep 2025'
status: 'Verified Repository'
featuredOrder: 4
repoUrl: 'https://github.com/RishiPuli/Plant-Disease-Detection'
stack:
  - 'Python'
  - 'TensorFlow / Keras'
  - 'EfficientNetB0'
  - 'OpenCV'
  - 'Flask REST API'
  - 'Plotly.js & Pandas'
  - 'scikit-learn'
highlightsRecruiter:
  - 'Built an end-to-end plant leaf disease classification pipeline distinguishing Healthy, Powdery Mildew, and Rust from field leaf imagery.'
  - 'Achieved 94% reported test accuracy across resumes and 146/150 (97.33%) on the repository’s held-out confusion matrix evaluation.'
  - 'Deployed via a Flask web interface and REST API with prediction history logging and Plotly analytics charts.'
highlightsEngineer:
  - 'Fine-tunes ImageNet-pretrained EfficientNetB0 with a custom Conv2D(256) head, GlobalAveragePooling2D, Dense(128), and 3-class softmax.'
  - 'Implements HSV green-range LeafSegmenter (morphological close/open + Gaussian blur) with 10% green-pixel validation and graceful fallback.'
  - 'Serves /predict (multipart + base64 JSON), /history, and /update_analytics backed by JSON persistence and CLI multi-leaf batch prediction.'
metrics:
  - label: 'Eval Matrix Accuracy'
    value: '97.33%'
    context: '146 / 150 test samples (50/50 Healthy, 46/50 Powdery, 50/50 Rust)'
  - label: 'Resume Test Benchmark'
    value: '94.0%'
    context: 'Cross-field leaf classification benchmark reported in resumes'
  - label: 'Target Classes'
    value: '3 Classes'
    context: 'Healthy · Powdery Mildew · Rust'
  - label: 'Backbone'
    value: 'EfficientNetB0'
    context: 'ImageNet weights + Conv2D(256) + GAP + Dense(128)'
role: 'Developer — built the data augmentation pipeline, HSV leaf segmentation module, EfficientNetB0 training/evaluation scripts, CLI predictor, and Flask + Plotly web application.'
limitationsSummary: 'Inspected public repository implements HSV color segmentation and class-probability explanations rather than U-Net or Grad-CAM heatmaps; training_history.jpg also shows validation loss volatility on small validation batches, underscoring the need for larger field datasets and regularization.'
screenshots:
  - src: '/images/projects/agritech/confusion-matrix.png'
    alt: 'AgriTech 3-class confusion matrix showing 50/50 Healthy, 46/50 Powdery, and 50/50 Rust predictions'
    caption: 'Evaluated 150-sample test confusion matrix (146/150 correct; 97.33% accuracy on matrix).'
  - src: '/images/projects/agritech/training-history.jpg'
    alt: 'Training and validation accuracy and loss curves over 30 epochs'
    caption: 'Observed training vs. validation curves highlighting small-validation-set variance.'
  - src: '/images/projects/agritech/data-samples.png'
    alt: 'Sample leaf images labeled powdery and healthy from the dataset'
    caption: 'Representative leaf imagery across varying outdoor lighting and backgrounds.'
---

## Problem Statement

Foliar fungal infections such as **Powdery Mildew** and **Rust** reduce crop yield rapidly when undetected. Field photographs captured on consumer devices introduce complex backgrounds, uneven sunlight, and leaf occlusion—making manual visual screening slow and error-prone without automated triage tools.

---

## Proposed Solution & System Architecture

Built in `github.com/RishiPuli/Plant-Disease-Detection` (`plant_disease_detection/`), **AgriTech** pairs background-suppressing computer vision preprocessing with a fine-tuned **EfficientNetB0** convolutional classifier exposed via both a CLI batch tool and a **Flask** diagnostic web service.

### End-to-End Implementation Workflow
1. **Input Acquisition (`app.py`, `predict.py`)**:
   - `POST /predict` accepts either `multipart/form-data` image uploads or base64-encoded JSON payloads, converting images to RGB and persisting timestamped inputs.
   - `predict.py` also provides a CLI mode (`--leaf`, `--all`, `--explain`) for single or batch directory inference.
2. **Leaf Validation & HSV Segmentation (`utils/segmentation.py`)**:
   - `_is_leaf_image()` converts RGB inputs to HSV and verifies at least **10% green-pixel area** (`[25, 40, 40]` to `[85, 255, 255]`) before classification, rejecting non-leaf images early.
   - `LeafSegmenter.segment()` applies HSV green masking, morphological `MORPH_CLOSE` + `MORPH_OPEN` (`5×5` kernel), and Gaussian smoothing (`sigma=1.0`) to suppress background clutter—with an automatic fallback to the full resized image if masking isolates zero foreground pixels.
3. **EfficientNetB0 Classification (`train.py`)**:
   - Pretrained `EfficientNetB0(include_top=False, weights='imagenet')` backbone followed by `Conv2D(256, (3, 3), activation='relu', name='top_conv_layer')`, `GlobalAveragePooling2D`, `Dense(128, relu)`, and `Dense(3, softmax)` (`Healthy`, `Powdery`, `Rust`).
   - Trained with Adam (`lr=1e-5`), categorical cross-entropy, `ModelCheckpoint` (`val_accuracy`), `EarlyStopping` (`patience=15`), and `ReduceLROnPlateau` (`factor=0.2`).
   - Data augmentation via `ImageDataGenerator` (`utils/dataset.py`): rotation (`30°`), width/height shifts (`0.2`), shear (`0.2`), zoom (`0.2`), and horizontal flip.
4. **Thresholding, Persistence & Analytics (`app.py`, `predict.py`)**:
   - `PlantDiseasePredictor` applies class-specific confidence gates (`healthy: 0.65`, `powdery: 0.45`, `rust: 0.50`) so borderline diseased leaves are not prematurely labeled healthy.
   - `save_prediction_history()` logs predictions to `static/history.json`, powering **Plotly.js** disease distribution pie charts and confidence-over-time trend lines via `/update_analytics`.

---

## Verified Evaluation & Artifacts

From the inspected repository artifacts (`confusion_matrix.png`, `training_history.jpg`, `data_samples.png`):
- **Confusion Matrix Evaluation (150 test images)**:
  - **Healthy**: `50 / 50` correct (`100%`)
  - **Powdery Mildew**: `46 / 50` correct (`92%` — `3` predicted as Healthy, `1` as Rust)
  - **Rust**: `50 / 50` correct (`100%`)
  - **Matrix Accuracy**: `146 / 150` (`97.33%`)
- **Resume Benchmark**: `94%` classification accuracy across evaluated field test runs.

---

## Challenges, Honest Code Audit & Future Scope

1. **Validation Set Variance**: Inspecting `training_history.jpg` shows training accuracy converging near `1.0` while validation accuracy/loss oscillates sharply across epochs—a classic sign of a small validation split relative to model capacity. Adding stronger dropout/weight decay, K-fold validation, and expanded field imagery is a clear next step.
2. **HSV Color Mask Sensitivity**: While HSV green masking works well on verdant leaves, severe chlorosis or heavy rust lesions can reduce green pixel percentages; fallback logic prevents crashes, and replacing HSV heuristics with a learned segmentation model (**U-Net**) is planned future work.
3. **Explainability Alignment**: Resume summaries note Grad-CAM / Integrated Gradients concepts; however, the inspected `Plant-Disease-Detection` source currently implements probability-level `--explain` output and a named `top_conv_layer` ready for Grad-CAM attachment rather than live Grad-CAM heatmap generation in `app.py`.
4. **History Storage**: Replacing flat-file `history.json` writes with SQLite/PostgreSQL would prevent concurrent write contention under multi-worker WSGI serving.
