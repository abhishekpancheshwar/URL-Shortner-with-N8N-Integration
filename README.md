# LinkShrink - Modern URL Shortener

A beautiful, modern URL shortening application built with **React**, **TypeScript**, and **Tailwind CSS**, powered by an **n8n workflow** for backend automation. Transform your long URLs into clean, shareable links with an elegant user interface.

![LinkShrink Preview](https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop)

---

## ✨ Features

- 🚀 **Lightning Fast** – Instant URL shortening via n8n automation
- 🎨 **Beautiful UI** – Modern design with smooth animations
- 🌙 **Dark Mode** – Toggle between light and dark themes
- 📱 **Fully Responsive** – Works on desktop, tablet, and mobile
- 📋 **One-Click Copy** – Instantly copy shortened links
- 📚 **History Tracking** – View your recently shortened URLs
- ✅ **URL Validation** – Smart error handling and feedback
- 🎉 **Success Animations** – Confetti celebrations for every success
- ⚡ **Real-Time Updates** – Instant status and results

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 + TypeScript  
- **Styling**: Tailwind CSS with custom animations  
- **Icons**: Lucide React  
- **Build Tool**: Vite  
- **Automation Backend**: n8n Workflow (No manual backend coding)  
- **Development**: HMR (Hot Module Replacement)  
- **Linting**: ESLint with TypeScript support  

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd linkShrink

# Install dependencies
npm install

# Start the development server
npm run dev
```

Visit **http://localhost:5173** in your browser.

---

## 🔄 n8n Workflow Integration

This app uses an **n8n webhook** instead of a traditional backend.  
The workflow handles:
- Receiving the original URL
- Generating a shortened link
- Returning the shortened URL in real time

**You can host the n8n workflow locally or on any cloud service**.  
Update the API endpoint in `src/utils/api.ts` to match your n8n webhook URL.

---

## 📁 Project Structure
```
src/
├── components/           # UI Components
│   ├── URLShortenerForm.tsx
│   ├── RecentURLs.tsx
│   └── SuccessAnimation.tsx
├── hooks/                # Custom React hooks
│   ├── useClipboard.ts
│   └── useLocalStorage.ts
├── utils/                # Helpers & API calls
│   ├── api.ts
│   └── validation.ts
├── App.tsx               # Main app component
├── main.tsx              # App entry point
└── index.css             # Global styles
```

---

## 🎯 Usage
1. **Enter a URL** – Paste a long URL into the form  
2. **Shorten** – Click the "Shorten URL" button  
3. **Copy & Share** – Copy with one click or open directly  
4. **Track History** – All shortened URLs are stored locally  

---

## 🔧 Available Scripts
- `npm run dev` – Start development server  
- `npm run build` – Create production build  
- `npm run preview` – Preview production build  
- `npm run lint` – Lint and fix code issues  

---

## 🎨 Design Philosophy
- Minimal, clutter-free UI  
- Mobile-first responsive design  
- Smooth theme transitions  
- Accessible & keyboard-friendly  
- Optimized animations  

---

## 🔒 Privacy & Security
- No external tracking  
- All data handled locally & securely via HTTPS  
- Only local storage for history and preferences  

---

## 📝 License
This project is licensed under the **MIT License**.

---

**Made with ❤️ using React, Tailwind, and n8n Automation**
