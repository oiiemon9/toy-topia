# Toy Topia

**ToyTopia** is a website where all kinds of children’s toys are available. Here, users can explore different types of toys and add them to their cart. They can also give **feedback** on the products. ToyTopia always showcases the most **popular toys** on the website.

## Features

The ToyTopia website includes various features. For example, a user can **view products**, and each product page is protected by a **private route** — if a user clicks on a product without being logged in, they will be redirected to the login page. After that, the user can **log in** or **register**. There are two login options: **email login** and **Google login**. Users can also **reset** their passwords. They can **contact** the admin and add products to their **cart**. There is also a **profile** page where users can view their information. This website is fully **responsive** for all devices.

## Npm Packages

Various npm packages have been installed in this website. Firstly, **React, Vite, React Router**, and **Tailwind CSS** have been used. Then, **Firebase** has been implemented for user authentication. **DaisyUI** is used along with Tailwind CSS. **React-Toastify** has been used to display beautiful toast notifications. For the slider section, **Swiper Slider** has been used. To display a countdown in one section, **React Countdown** has been implemented. **Framer Motion** has been used to add simple animations, and **React Icons** has been used for icons.

### Dependencies

```bash
 "dependencies": {
    "@smastrom/react-rating": "^1.5.0",
    "@tailwindcss/vite": "^4.1.15",
    "daisyui": "^5.3.7",
    "firebase": "^12.4.0",
    "google-map-react": "^2.2.5",
    "motion": "^12.23.24",
    "react": "^19.1.1",
    "react-countdown": "^2.3.6",
    "react-dom": "^19.1.1",
    "react-icons": "^5.5.0",
    "react-router": "^7.9.4",
    "react-toastify": "^11.0.5",
    "swiper": "^12.0.3",
    "tailwindcss": "^4.1.15"
  },
```

```bash
  "devDependencies": {
    "@eslint/js": "^9.36.0",
    "@types/react": "^19.1.16",
    "@types/react-dom": "^19.1.9",
    "@vitejs/plugin-react": "^5.0.4",
    "eslint": "^9.36.0",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.22",
    "globals": "^16.4.0",
    "vite": "^7.1.7"
  }
```

## How to Use

Clone the repo and install dependencies:

```bash
git clone https://github.com/oiiemon9/study-mate-client.git
cd study-mate-client
npm install
```

Set up environment variables by creating a .env file in the root directory:

```bash
VITE_apiKey=******************
VITE_authDomain=******************
VITE_projectId=****************
VITE_storageBucket=******************
VITE_messagingSenderId=****************
VITE_appId=****************
```

Run the application:

```bash
npm run dev
```

## Live Link

<a href="https://my-toy-topia.web.app/">https://my-toy-topia.web.app/</a>
<br/>
<a href="https://incandescent-madeleine-efafe0.netlify.app/">https://incandescent-madeleine-efafe0.netlify.app/</a>
