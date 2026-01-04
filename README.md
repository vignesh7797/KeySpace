# KeySpace - Modern React Landing Page Template

![KeySpace](./public/preview.png)

**KeySpace** is a modern, fully responsive landing page template built with React, Vite, and Tailwind CSS. Perfect for SaaS products, project management tools, productivity apps, and modern web applications.

## 🌟 Key Features

- ✅ **Modern Tech Stack** - React 19, Vite 7, Tailwind CSS 3
- ✅ **Fully Responsive** - Mobile-first design, works on all devices
- ✅ **Custom Carousel Component** - Advanced carousel with touch/drag support, autoplay, infinite loop
- ✅ **Mobile Navigation** - Responsive sidebar with burger menu
- ✅ **Custom Color Scheme** - Easy-to-customize color palette
- ✅ **Lucide Icons** - 1000+ beautiful icons included
- ✅ **Smooth Animations** - Engaging transitions and effects
- ✅ **Clean Code** - Well-organized, maintainable codebase
- ✅ **Fast Performance** - Optimized with Vite for blazing-fast builds
- ✅ **Easy Customization** - Component-based architecture

## 📦 What's Included

```
keyspace/
├── src/
│   ├── assets/          # Images, SVG files
│   ├── components/      # Reusable React components
│   │   ├── Carousel.jsx       # Advanced carousel component
│   │   ├── CarouselExample.jsx
│   │   ├── Sidebar.jsx        # Mobile sidebar navigation
│   │   └── header.jsx         # Header component
│   ├── App.jsx          # Main application component
│   ├── App.css          # Custom styles
│   ├── index.css        # Global styles with Tailwind
│   └── main.jsx         # Application entry point
├── public/              # Static assets
├── Documentation/       # Complete documentation
├── package.json
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Basic knowledge of React

### Installation

1. **Extract the template files**
```bash
unzip keyspace-template.zip
cd keyspace
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
# or
yarn build
```

The optimized files will be in the `dist/` folder.

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  'primary-dark': '#043873',
  'primary': '#4F9CF9',
  'secondary': '#FFE492',
  'info': '#A7CEFC',
  'dark': '#212529',
}
```

### Fonts

The template uses Inter font from Google Fonts. To change it, edit `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Your-Font:wght@100..900&display=swap');
```

And update `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Your-Font', 'system-ui', 'sans-serif'],
}
```

### Images

Replace images in `src/assets/` with your own. Supported formats: PNG, JPG, SVG.

## 🧩 Components

### Carousel Component

Advanced carousel with full customization:

```jsx
<Carousel
  autoPlay={true}
  interval={3000}
  visibleSlides={1}
  showControls={true}
  showIndicators={true}
  infiniteLoop={true}
  indicatorPosition="bottom-8"
  indicatorColor="#FFE492"
  controlColor="#043873"
  controlBgColor="white/90"
>
  {/* Your slides */}
</Carousel>
```

**Props:**
- `autoPlay` - Enable/disable auto-play
- `interval` - Time between slides (ms)
- `visibleSlides` - Number of slides visible
- `showControls` - Show/hide navigation arrows
- `showIndicators` - Show/hide dot indicators
- `infiniteLoop` - Enable infinite scrolling
- `indicatorPosition` - Position from bottom (e.g., 'bottom-4')
- `indicatorColor` - Color of indicators
- `controlColor` - Color of arrows
- `controlBgColor` - Background color of control buttons

### Sidebar Component

Responsive sidebar with mobile support:

```jsx
<Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: ≥ 1024px

## 🔧 Tech Stack

- **React 19** - Latest React with improved performance
- **Vite 7** - Next-generation frontend tooling
- **Tailwind CSS 3** - Utility-first CSS framework
- **Lucide React** - Beautiful, consistent icons
- **PostCSS** - CSS transformations
- **ESLint** - Code linting

## 📖 Documentation

Detailed documentation is available in the `Documentation/` folder:

- `INSTALLATION.md` - Step-by-step installation guide
- `CUSTOMIZATION.md` - Complete customization guide
- `COMPONENTS.md` - Component API reference
- `DEPLOYMENT.md` - Deployment instructions

## 🚀 Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### GitHub Pages

Update `vite.config.js`:

```javascript
export default defineConfig({
  base: '/your-repo-name/',
  // ...
})
```

Then:

```bash
npm run build
gh-pages -d dist
```

## 🐛 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This template is licensed for use by a single end product. See LICENSE.txt for details.

## 🤝 Support

If you need help or have questions:

- 📧 Email: vigneshwaran7797@gmail.com
- 💬 Support Forum: [Link to your support]
- 📚 Documentation: Check the Documentation folder

## 🎉 Credits

- Icons: [Lucide Icons](https://lucide.dev/)
- Fonts: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)
- Built with: React, Vite, Tailwind CSS

## 📋 Changelog

See CHANGELOG.md for version history and updates.

---

**Made with ❤️ for developers and designers**

*Thank you for choosing KeySpace! If you enjoy this template, please consider leaving a rating.*
