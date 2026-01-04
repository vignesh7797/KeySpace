# Customization Guide

This guide will help you customize the KeySpace template to match your brand and requirements.

## Table of Contents

1. [Colors](#colors)
2. [Typography](#typography)
3. [Logo](#logo)
4. [Images](#images)
5. [Content](#content)
6. [Styling](#styling)
7. [Adding New Sections](#adding-new-sections)

## Colors

### Changing Brand Colors

Edit `tailwind.config.js`:

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#043873',  // Change this
        'primary': '#4F9CF9',        // Change this
        'secondary': '#FFE492',      // Change this
        'info': '#A7CEFC',          // Change this
        'dark': '#212529',          // Change this
      },
    },
  },
}
```

### Color Usage Examples

After changing colors in config, they're available throughout the template:

```jsx
<div className="bg-primary text-white">
<button className="bg-secondary hover:bg-secondary/80">
<p className="text-primary-dark">
```

### Finding Where Colors Are Used

Search your project for:
- `bg-primary` - Background colors
- `text-primary` - Text colors
- `border-primary` - Border colors
- `hover:bg-primary` - Hover states

## Typography

### Changing Fonts

1. **Choose a font from Google Fonts**: [fonts.google.com](https://fonts.google.com)

2. **Update `src/index.css`**:

```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100..900&display=swap');
```

3. **Update `tailwind.config.js`**:

```javascript
fontFamily: {
  sans: ['Poppins', 'system-ui', 'sans-serif'],
}
```

### Custom Font Files

If you want to use custom font files:

1. Place font files in `src/assets/fonts/`
2. Add to `src/index.css`:

```css
@font-face {
  font-family: 'CustomFont';
  src: url('./assets/fonts/CustomFont.woff2') format('woff2');
  font-weight: normal;
  font-style: normal;
}
```

3. Update Tailwind config:

```javascript
fontFamily: {
  sans: ['CustomFont', 'system-ui', 'sans-serif'],
}
```

### Font Sizes

Tailwind provides utility classes for font sizes:
- `text-xs` - Extra small
- `text-sm` - Small
- `text-base` - Base (16px)
- `text-lg` - Large
- `text-xl` to `text-9xl` - Extra large

## Logo

### Replacing the Logo

1. Prepare your logo:
   - **Format**: SVG (recommended) or PNG
   - **Size**: Approximately 160px width for header
   - **Background**: Transparent recommended

2. Replace files in `src/assets/`:
   - `logo-white.svg` - For dark backgrounds
   - `logo-dark.svg` - For light backgrounds (if needed)

3. Logo is used in `src/components/header.jsx`:

```jsx
<img src="src/assets/logo-white.svg" alt="Your Brand" height={34} width={160} />
```

Update dimensions to match your logo proportions.

## Images

### Image Guidelines

- **Hero Images**: 1920x1080px or larger
- **Icons/Graphics**: SVG format preferred
- **Product Screenshots**: High resolution, optimized for web
- **Team Photos**: 300x300px minimum, square format

### Replacing Images

1. Place new images in `src/assets/`
2. Update references in `src/App.jsx`:

```jsx
<img src="src/assets/your-new-image.svg" alt="Description" />
```

### Image Optimization

Before adding images:

1. **Compress images**: Use [tinypng.com](https://tinypng.com/)
2. **Convert to WebP**: For better performance
3. **Use appropriate sizes**: Don't use 4K images for thumbnails

### Background Images

Edit in `src/App.jsx`:

```jsx
<section className='bg-[url(src/assets/your-bg.svg)] bg-cover bg-center'>
```

## Content

### Changing Text Content

Edit `src/App.jsx` to change all text content:

```jsx
{/* Hero Section */}
<h1>Your Custom Headline</h1>
<p>Your custom description</p>
<button>Your CTA Text</button>
```

### Navigation Menu

Edit `src/components/header.jsx`:

```jsx
<a href="#products">Products</a>
<a href="#solutions">Solutions</a>
<a href="#pricing">Pricing</a>
```

### Mobile Sidebar Menu

Edit `src/components/Sidebar.jsx`:

```jsx
<li>
  <a href="#">Your Menu Item</a>
</li>
```

## Styling

### Custom Button Styles

Buttons are defined in `src/index.css`:

```css
.primary-btn {
  @apply bg-primary text-white font-semibold py-4 px-6 rounded-lg 
         hover:bg-primary/70 transition duration-300;
}

.secondary-btn {
  @apply bg-secondary text-primary-dark font-semibold py-4 px-6 
         rounded-lg hover:bg-secondary/70 transition duration-300;
}
```

### Creating Custom Buttons

Add new button style to `src/index.css`:

```css
.custom-btn {
  @apply bg-your-color text-white px-6 py-3 rounded-full 
         hover:shadow-lg transition-all duration-300;
}
```

Use in components:

```jsx
<button className="custom-btn">Click Me</button>
```

### Spacing & Layout

Adjust spacing using Tailwind utilities:
- `mt-4`, `mb-4` - Margin top/bottom
- `pt-8`, `pb-8` - Padding top/bottom
- `gap-4` - Gap between flex/grid items
- `space-y-4` - Vertical spacing between children

## Adding New Sections

### Basic Section Template

```jsx
<section className='py-16 px-4 bg-white'>
  <div className='container mx-auto'>
    <h2 className='text-4xl font-bold text-center mb-8'>Section Title</h2>
    <div className='grid md:grid-cols-2 gap-8'>
      {/* Your content here */}
    </div>
  </div>
</section>
```

### Feature Cards

```jsx
<div className='grid md:grid-cols-3 gap-6'>
  <div className='p-6 rounded-lg border hover:shadow-lg transition'>
    <h3 className='text-xl font-bold mb-4'>Feature Title</h3>
    <p>Feature description goes here.</p>
  </div>
  {/* Repeat for more cards */}
</div>
```

### Testimonials Section

```jsx
<section className='py-16 bg-gray-50'>
  <div className='container mx-auto'>
    <h2 className='text-3xl font-bold text-center mb-12'>What Our Clients Say</h2>
    {/* Add Carousel component with testimonials */}
  </div>
</section>
```

## Advanced Customization

### Carousel Settings

Customize carousel in `src/App.jsx`:

```jsx
<Carousel
  autoPlay={true}          // Enable/disable autoplay
  interval={3000}          // Time between slides (ms)
  visibleSlides={1}        // Number of visible slides
  showControls={true}      // Show/hide arrows
  showIndicators={true}    // Show/hide dots
  infiniteLoop={true}      // Enable infinite scrolling
  indicatorPosition="bottom-8"  // Indicator spacing
  indicatorColor="#FFE492"      // Dot color
  controlColor="#043873"        // Arrow color
  controlBgColor="white/90"     // Control button background
>
  {/* Your slides */}
</Carousel>
```

### Responsive Design

Adjust breakpoints in your components:

```jsx
<div className='flex flex-col md:flex-row lg:gap-12'>
  {/* Content */}
</div>
```

Breakpoints:
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up
- `2xl:` - 1536px and up

### Custom Animations

Add to `src/index.css`:

```css
@keyframes slideIn {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

.slide-in {
  animation: slideIn 0.5s ease-out;
}
```

Use in components:

```jsx
<div className="slide-in">Animated content</div>
```

## Best Practices

1. **Test on multiple devices** after customization
2. **Keep backups** of original files before major changes
3. **Use semantic HTML** for better SEO
4. **Optimize images** before adding them
5. **Test with** `npm run build` to ensure production build works
6. **Check accessibility** - use proper alt text, ARIA labels
7. **Maintain consistent spacing** throughout the design

## Need Help?

- Review component examples in `COMPONENTS.md`
- Check Tailwind CSS documentation: [tailwindcss.com](https://tailwindcss.com)
- Contact support: vigneshwaran7797@gmail.com

---

**Happy Customizing!** 🎨
