# 🛒 E-Commerce App

A modern and responsive e-commerce application built with React, Redux Toolkit, and Material-UI.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat&logo=react)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.9.0-764ABC?style=flat&logo=redux)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=flat&logo=vite)
![Material-UI](https://img.shields.io/badge/Material--UI-7.0.0-007FFF?style=flat&logo=mui)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.14-38B2AC?style=flat&logo=tailwind-css)

## 📋 Table of Contents

- [Features](#-features)
- [Technologies](#-technologies)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Scripts](#-scripts)
- [Contributing](#-contributing)

## ✨ Features

- 🛍️ Product listing and detail viewing
- 🛒 Shopping cart management (add, remove, update quantity)
- ⭐ Product rating system
- 🔍 Modern and user-friendly interface
- 📱 Responsive design (mobile-friendly)
- 🎨 Sleek design with Material-UI and Tailwind CSS
- 🔄 Centralized state management with Redux Toolkit
- 🚀 Page routing with React Router

## 🛠 Technologies

### Frontend
- **React 18.3.1** - UI library
- **Vite 7.1.7** - Fast build tool and development server
- **Redux Toolkit 2.9.0** - State management
- **React Router DOM 7.9.4** - Routing

### UI & Styling
- **Material-UI 7.0.0** - React UI component library
- **Tailwind CSS 4.1.14** - Utility-first CSS framework
- **React Icons 5.5.0** - Icon library
- **Emotion** - CSS-in-JS styling

### Other
- **Axios 1.12.2** - HTTP client
- **ESLint** - Code linting

## 📦 Installation

### Requirements
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. Clone the repository:
```bash
git clone <repository-url>
cd eCommerceApp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open in your browser:
```
http://localhost:5173
```

## 🚀 Usage

### Development
```bash
npm run dev
```
Starts the Vite development server. Hot Module Replacement (HMR) is active.

### Production Build
```bash
npm run build
```
Creates an optimized build for production. Outputs to the `dist` folder.

### Preview
```bash
npm run preview
```
Used to test the production build locally.

### Linting
```bash
npm run lint
```
Checks code quality with ESLint.

## 📁 Project Structure

```
eCommerceApp/
├── public/                  # Static files
├── src/
│   ├── components/         # React components
│   │   ├── Cart.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── IncreaseDecreaseInput.jsx
│   │   ├── Product.jsx
│   │   ├── ProductInBasket.jsx
│   │   ├── ProductList.jsx
│   │   └── Rating.jsx
│   ├── config/
│   │   └── RouterConfig.jsx    # Route configuration
│   ├── container/
│   │   └── PageContainer.jsx   # Layout wrapper
│   ├── css/
│   │   └── Header.css          # Component-specific styles
│   ├── images/                 # Image files
│   │   └── main-logo.png
│   ├── pages/                  # Page components
│   │   ├── Contact.jsx
│   │   ├── Help.jsx
│   │   ├── Home.jsx
│   │   └── NotFoundPage.jsx
│   ├── redux/                  # Redux store and slices
│   │   ├── slices/
│   │   │   ├── appSlice.jsx
│   │   │   └── productSlice.jsx
│   │   └── store.jsx
│   ├── utils/                  # Helper functions
│   │   └── numUtils.js
│   ├── App.css
│   ├── App.jsx                 # Main application component
│   └── main.jsx               # Application entry point
├── dist/                       # Build output
├── eslint.config.js           # ESLint configuration
├── vite.config.js             # Vite configuration
├── package.json
└── README.md
```

## 📜 Scripts

| Script | Description |
|--------|----------|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Checks code quality |

## 🎯 Main Components

### Components
- **Header** - Navbar and logo
- **Footer** - Footer section
- **ProductList** - Product list view
- **Product** - Individual product card
- **Cart** - Shopping cart
- **ProductInBasket** - Cart item component
- **Rating** - Star rating component
- **IncreaseDecreaseInput** - Quantity increase/decrease control

### Pages
- **Home** - Home page
- **Contact** - Contact page
- **Help** - Help page
- **NotFoundPage** - 404 page

### Redux Slices
- **appSlice** - General application state
- **productSlice** - Product and cart management

## 🔧 Configuration

### Vite
The project is configured with Vite. You can customize settings in `vite.config.js`.

### ESLint
ESLint rules are defined in `eslint.config.js`. React best practices are followed.

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This is a private project.

## 👤 Contact

Please contact us for any questions.

---

⭐ Don't forget to give this project a star if you like it!
