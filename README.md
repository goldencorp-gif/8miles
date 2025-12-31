
# 8 Miles Estate Website

This is a modern real estate website built with React, Vite, and Tailwind CSS.

## 🎨 How to Add Your Logo

To ensure your logo works correctly in both development and production (e.g., Netlify):

1.  **Locate the `public` folder**: This folder is in the root directory of your project.
2.  **Add your images**:
    *   Place your main logo (colored) in this folder and name it `logo.png`.
    *   (Optional) Place your footer logo (usually white/transparent) in this folder and name it `logo-footer.png`.
3.  **Configure**:
    *   Open `public/site-settings.json`.
    *   Ensure the paths match your filenames (e.g., `"/logo.png"`).

The website will automatically detect these images. If no image is found, it will gracefully fallback to the text-based "8 MILES Estate" logo.

## 🚀 Deployment

This project is configured for deployment on Netlify via GitHub.

1.  **Build Command**: `npm run build`
2.  **Publish Directory**: `dist`
