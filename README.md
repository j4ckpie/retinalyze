<div align="center">

# 👁️ Retinalyze

**Fundus image analysis app for diabetic retinopathy diagnosis support**

![Status](https://img.shields.io/badge/status-in%20development-yellow)
![Python](https://img.shields.io/badge/python-3.11-blue)
<!-- ![PyTorch](https://img.shields.io/badge/PyTorch-2.x-ee4c2c)
![License](https://img.shields.io/badge/license-TBD-lightgrey) -->

Developed as part of the **Team Project** course at the **Warsaw University of Technology**.

</div>

---

## Table of Contents

- [About](#-about)
<!--
- [Features](#-features)
- [How It Works](#%EF%B8%8F-how-it-works)
- [AI Models](#-ai-models)
- [Architecture](#%EF%B8%8F-architecture)
- [Tech Stack](#%EF%B8%8F-tech-stack)
- [Repository Structure](#-repository-structure)
- [Getting Started](#-getting-started)
- [Team](#-team)
- [Contributing](#-contributing)
- [Disclaimer](#%EF%B8%8F-disclaimer)
-->

## About

**Retinalyze** is a web application that analyzes eye fundus images for signs of **diabetic retinopathy (DR)**. Using the uploaded images, the app:

1. assesses **image quality**,
2. classifies **DR severity** using pretrained AI models,
3. highlights **regions of interest (ROI)** with suggested lesions,
4. generates a **demonstration examination report**.

The project uses **off-the-shelf pretrained models** without any additional training or fine-tuning.

## Running

Requires [Node.js](https://nodejs.org/) 22.12 or newer.

```
cd frontend
npm install
npm run dev
```

Then open the address shown in the terminal (by default http://localhost:5173).

For now you can load fundus images (JPG/PNG), switch between them, zoom and pan. The AI analysis is not connected yet.

## More coming soon...
