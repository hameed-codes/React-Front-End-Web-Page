# 🌐 Agency.ai — React Frontend Web Page

> A fully responsive, dark/light mode agency landing page built with React and Tailwind CSS, featuring smooth animations, a contact form, and a clean multi-section layout.

🔗 **Live Demo:** [Click here](https://agency-ai-react-frontend-web-page.vercel.app/)

![light](./src/assets/screenshot_lightMode.jpeg) ![dark](./src/assets/screenshot_darkMode.jpeg) |


---

## ✨ Features

- 🌙 Dark / Light mode with OS preference detection and localStorage persistence
- 🧭 Responsive Navbar with animated mobile sidebar menu
- 🦸 Hero section with gradient text and decorative background images
- 🏢 Trusted By section displaying company logos
- 🛠️ Services section with interactive mouse-tracking glow effect on cards
- 💼 Our Work section showcasing projects in a responsive grid
- 👥 Team section with member cards
- 📬 Contact form integrated with **Web3Forms** API and toast notifications
- 📰 Footer with newsletter subscription and social media links
- ⚡ Smooth hover animations and transitions throughout

---

## 🛠️ Built With

- React 18
- Vite
- Tailwind CSS v4
- Web3Forms API
- react-hot-toast
- Google Fonts (Manrope)
- JavaScript (ES6+)

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm

### Installation

```bash
git clone https://github.com/hameed-codes/React-Front-End-Web-Page.git
cd React-Front-End-Web-Page
npm install
npm run dev
```

---

## 📁 Folder Structure

```
AGENCY AI/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── OurWork.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── Services.jsx
│   │   ├── Team.jsx
│   │   ├── ThemeToggleBtn.jsx
│   │   ├── Title.jsx
│   │   └── TrustedBySection.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

---

## 🧠 What I Learned

- Implementing dark/light mode with OS detection using `window.matchMedia` and `localStorage`
- Building a responsive mobile sidebar menu with smooth open/close transitions
- Creating a mouse-tracking glow effect using `useRef`, `useState`, and `getBoundingClientRect()`
- Integrating a third-party contact form API (Web3Forms) with async form handling
- Using `react-hot-toast` for clean success/error notifications
- Reusing a shared `Title` component across multiple sections
- Managing theme state globally and passing it down via props

---


## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Made with ❤️ by [Hameed Khan](https://github.com/hameed-codes)**  
[GitHub](https://github.com/hameed-codes) · [LinkedIn](https://linkedin.com/in/hameed-khan-86157339a)
