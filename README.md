# Juan Sebastián Toapanta — Portfolio

Personal portfolio website showcasing my projects, technical skills, education and experience as a Software Developer.

The portfolio was designed with a modern, responsive and minimal approach, focusing on performance, accessibility and a clean user experience.

## 🚀 Live Demo

[View Portfolio](https://portfolio-sebxs29.web.app/)

## 📌 About the Project

This portfolio was created to present my development journey, technical skills and projects in a professional and accessible way.

The website is a single-page application with support for:

* English and Spanish
* Light and dark themes
* Responsive design
* Project showcase
* GitHub and LinkedIn links
* CV download
* Mobile navigation
* Custom 404 error page
* Smooth animations and visual effects

## ✨ Features

### 🌐 Internationalization

The website supports two languages:

* 🇺🇸 English
* 🇪🇸 Spanish

Content is managed centrally, making it easy to maintain and extend translations.

### 🌓 Dark / Light Mode

Users can switch between dark and light themes.

The selected theme is stored in `localStorage` so the preference remains after refreshing the page.

### 📱 Responsive Design

The interface adapts to different screen sizes:

* Desktop
* Tablet
* Mobile

The navigation includes a dedicated mobile menu.

### 🎨 Modern UI

The interface uses:

* Glassmorphism-inspired panels
* Responsive layouts
* Animated elements
* Hover interactions
* Consistent spacing and typography
* Reusable UI components

### 📂 Project Showcase

The portfolio currently presents two main projects.

#### QuitoCare

A web-based telemedicine application focused on providing an accessible experience for patients.

**Technologies:**

* React
* Vite
* JavaScript
* Firebase

[View Repository](https://github.com/sebxs29/quito-care-react)
[View Live Demo](https://quitocare1.netlify.app/)

#### Gym Management System

A desktop application developed to manage different aspects of a gym, including clients, trainers, plans and memberships.

**Technologies:**

* Java
* JavaFX
* PostgreSQL
* Maven

[View Repository](https://github.com/sebxs29/sistema-gimnasio)

### 📄 CV Download

The portfolio provides a direct download of my CV from the website.

The CV is stored in the `public` directory and can be accessed without requiring an additional backend.

### ❌ Custom 404 Page

A custom error page is included for routes or resources that do not exist, maintaining the visual identity of the portfolio instead of displaying a generic browser or hosting error.

## 🛠️ Technologies

### Frontend

* React
* Vite
* JavaScript (JSX)
* Tailwind CSS
* HTML5
* CSS3

### UI & Animations

* shadcn/ui
* Base UI
* Lucide React
* React Icons
* Motion

### Development Tools

* Git
* GitHub
* VS Code
* npm

### Deployment

* Firebase Hosting

## 📂 Project Structure

```text
portfolio-sebxs29/
│
├── public/
│   ├── cv.pdf
│   └── ...
│
├── src/
│   ├── assets/
│   │   ├── project-1.png
│   │   └── project-2.png
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Section.jsx
│   │   │
│   │   └── ui/
│   │       └── ...
│   │
│   ├── context/
│   │   └── SiteContext.jsx
│   │
│   ├── data/
│   │   ├── profile.js
│   │   └── stack.js
│   │
│   ├── pages/
│   │   ├── Landing.jsx
│   │   └── NotFound.jsx
│   │
│   ├── content/
│   │   └── ...
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .firebaserc
├── firebase.json
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/sebxs29/portfolio-sebxs29.git
```

Navigate into the project:

```bash
cd portfolio-sebxs29
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at the local development URL provided by Vite.

## 🏗️ Build

To generate the production build:

```bash
npm run build
```

The optimized production files will be generated inside:

```text
dist/
```

To preview the production build locally:

```bash
npm run preview
```

## 🔥 Firebase Hosting

The project is deployed using Firebase Hosting.

After building the application:

```bash
npm run build
```

Deploy the project with:

```bash
firebase deploy
```

The Firebase configuration is defined in:

```text
firebase.json
```

The Firebase project configuration is defined in:

```text
.firebaserc
```

The hosting configuration serves the generated `dist` directory.

## 🔐 Configuration

Personal information such as name, email, GitHub, LinkedIn and CV path is centralized in:

```text
src/data/profile.js
```

Example:

```javascript
export const profile = {
  name: "Juan Sebastián Toapanta",
  initials: "S29",
  role: "Software Developer",
  email: "your-email@example.com",
  github: "https://github.com/yourusername",
  linkedin: "https://www.linkedin.com/in/yourusername/",
  location: "Quito, Ecuador",
  available: true,
  resume: "/cv.pdf",
};
```

## 📚 What I Learned

This project helped reinforce several concepts related to modern web development, including:

* React component architecture
* Reusable components
* React Context
* State management
* Responsive design
* Tailwind CSS
* Component libraries
* Animations
* Internationalization
* Local storage
* Production builds with Vite
* Firebase Hosting
* Git and GitHub workflows

## 🔮 Future Improvements

Potential improvements for future versions include:

* Add more projects
* Add a detailed experience section
* Add project filtering
* Improve accessibility
* Add performance monitoring
* Add analytics
* Improve SEO metadata
* Add automated deployment with GitHub Actions

## 👨‍💻 Author

**Juan Sebastián Toapanta**

Software Developer student based in Quito, Ecuador, currently focused on developing my skills in modern web development and working toward becoming a Full-Stack Developer.

### Connect with me

* GitHub: https://github.com/sebxs29
* LinkedIn: https://www.linkedin.com/in/sebxs29/
* Email: [sebas29t@gmail.com](mailto:sebas29t@gmail.com)

---

Built with React, Vite and Tailwind CSS.
