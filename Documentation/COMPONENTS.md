# Component Documentation

Complete reference for all components included in KeySpace template.

## Table of Contents

1. [Carousel Component](#carousel-component)
2. [Sidebar Component](#sidebar-component)
3. [Header Component](#header-component)

---

## Carousel Component

Advanced carousel component with touch/drag support, autoplay, and infinite loop.

### Location
`src/components/Carousel.jsx`

### Features

- ✅ Autoplay with customizable interval
- ✅ Infinite loop scrolling
- ✅ Touch/swipe support (mobile)
- ✅ Drag support (desktop)
- ✅ Customizable indicators
- ✅ Navigation controls
- ✅ Multiple visible slides
- ✅ Responsive design
- ✅ Custom colors

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Slides to display in carousel |
| `autoPlay` | boolean | `true` | Enable/disable automatic slide progression |
| `interval` | number | `3000` | Time between slides in milliseconds |
| `visibleSlides` | number | `1` | Number of slides visible at once |
| `showControls` | boolean | `true` | Show/hide navigation arrows |
| `showIndicators` | boolean | `true` | Show/hide dot indicators |
| `infiniteLoop` | boolean | `true` | Enable/disable infinite scrolling |
| `indicatorPosition` | string | `'bottom-4'` | Tailwind class for indicator position |
| `indicatorColor` | string | `'white'` | Hex color or CSS color name |
| `controlColor` | string | `'white'` | Color of navigation arrows |
| `controlBgColor` | string | `'white/80'` | Background color of control buttons |

### Basic Usage

```jsx
import Carousel from './components/Carousel';

function MyComponent() {
  const slides = [
    { id: 1, content: 'Slide 1' },
    { id: 2, content: 'Slide 2' },
    { id: 3, content: 'Slide 3' },
  ];

  return (
    <Carousel>
      {slides.map(slide => (
        <div key={slide.id} className="p-8 bg-primary text-white rounded-lg">
          <h3>{slide.content}</h3>
        </div>
      ))}
    </Carousel>
  );
}
```

### Advanced Usage

```jsx
<Carousel
  autoPlay={true}
  interval={5000}
  visibleSlides={3}
  showControls={true}
  showIndicators={true}
  infiniteLoop={true}
  indicatorPosition="bottom-12"
  indicatorColor="#FFE492"
  controlColor="#043873"
  controlBgColor="white/90"
>
  {slides.map(slide => (
    <div key={slide.id} className="mb-16">
      {/* Note: Add bottom margin for space between slides and indicators */}
      {slide.content}
    </div>
  ))}
</Carousel>
```

### Responsive Example

```jsx
{/* Desktop: 3 slides, Mobile: 1 slide */}
<div className="hidden md:block">
  <Carousel visibleSlides={3} autoPlay={false}>
    {slides.map(slide => <div key={slide.id}>{slide.content}</div>)}
  </Carousel>
</div>

<div className="md:hidden">
  <Carousel visibleSlides={1} autoPlay={true}>
    {slides.map(slide => <div key={slide.id}>{slide.content}</div>)}
  </Carousel>
</div>
```

### Touch & Drag Behavior

- **Mobile**: Swipe left/right to navigate
- **Desktop**: Click and drag to navigate
- **Minimum swipe distance**: 50px
- **Smooth transitions**: 300ms duration

### Important Notes

1. **Bottom Margin**: Add `mb-8`, `mb-12`, or similar to slide content to create space between slides and indicators when using custom `indicatorPosition`

2. **Slide Width**: Each slide automatically takes full width divided by `visibleSlides`

3. **Performance**: For optimal performance with many slides, consider lazy loading images

4. **Infinite Loop**: Works by cloning slides at start/end, so no visual gap

### Customization Examples

#### Testimonial Carousel

```jsx
<Carousel
  autoPlay={true}
  interval={4000}
  visibleSlides={1}
  indicatorColor="#212529"
  controlColor="#ffffff"
  controlBgColor="#212529"
>
  {testimonials.map(item => (
    <div key={item.id} className="bg-white p-8 rounded-lg shadow-xl mb-10">
      <p className="text-gray-600 mb-4">"{item.quote}"</p>
      <div className="flex items-center gap-4">
        <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full" />
        <div>
          <p className="font-bold">{item.name}</p>
          <p className="text-sm text-gray-500">{item.role}</p>
        </div>
      </div>
    </div>
  ))}
</Carousel>
```

#### Product Showcase

```jsx
<Carousel
  autoPlay={false}
  visibleSlides={3}
  indicatorPosition="bottom-16"
  indicatorColor="#4F9CF9"
>
  {products.map(product => (
    <div key={product.id} className="mb-20">
      <img src={product.image} alt={product.name} className="rounded-lg mb-4" />
      <h3 className="text-xl font-bold">{product.name}</h3>
      <p className="text-gray-600">${product.price}</p>
    </div>
  ))}
</Carousel>
```

---

## Sidebar Component

Responsive mobile sidebar navigation with overlay.

### Location
`src/components/Sidebar.jsx`

### Features

- ✅ Slide-in animation
- ✅ Dark overlay when open
- ✅ Close on overlay click
- ✅ Close button
- ✅ Hidden on desktop (≥1024px)
- ✅ Smooth transitions

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | boolean | required | Controls sidebar visibility |
| `onClose` | function | required | Callback when sidebar closes |

### Usage

```jsx
import { useState } from 'react';
import Sidebar from './components/Sidebar';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
      
      <button onClick={() => setIsSidebarOpen(true)}>
        Open Menu
      </button>
    </>
  );
}
```

### Customizing Menu Items

Edit `src/components/Sidebar.jsx`:

```jsx
<nav className="flex-1 p-4">
  <ul className="space-y-2">
    <li>
      <a href="#home" className="block px-4 py-3 rounded-lg text-dark hover:bg-primary hover:text-white">
        Home
      </a>
    </li>
    <li>
      <a href="#about" className="block px-4 py-3 rounded-lg text-dark hover:bg-primary hover:text-white">
        About
      </a>
    </li>
    {/* Add more items */}
  </ul>
</nav>
```

### Styling

Default styles include:
- **Width**: 256px (16rem)
- **Background**: White
- **Animation**: Slide from left (300ms)
- **Overlay**: Black with 50% opacity
- **Z-index**: 50 (sidebar), 40 (overlay)

To customize, edit classes in `Sidebar.jsx`:

```jsx
<aside className="fixed top-0 left-0 h-full w-80 bg-gray-900 text-white ...">
  {/* Custom styling */}
</aside>
```

---

## Header Component

Main navigation header with responsive design.

### Location
`src/components/header.jsx`

### Features

- ✅ Responsive design
- ✅ Mobile burger menu
- ✅ Desktop navigation
- ✅ Logo/brand
- ✅ Call-to-action buttons
- ✅ Smooth transitions

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onMenuClick` | function | required | Callback when burger menu is clicked |

### Usage

```jsx
import Header from './components/header';

function App() {
  const handleMenuClick = () => {
    // Open sidebar
    setIsSidebarOpen(true);
  };

  return (
    <header className="bg-primary-dark">
      <Header onMenuClick={handleMenuClick} />
    </header>
  );
}
```

### Customizing Navigation Links

Edit `src/components/header.jsx`:

```jsx
<div className="hidden lg:flex items-center justify-end gap-8">
  <a href="#products">Products</a>
  <a href="#solutions">Solutions</a>
  <a href="#pricing">Pricing</a>
  <a href="#contact">Contact</a>
  
  <button className='secondary-btn'>Login</button>
  <button className='primary-btn'>Sign Up</button>
</div>
```

### Mobile Behavior

- **< 1024px**: Shows burger menu, hides navigation links
- **≥ 1024px**: Shows full navigation, hides burger menu

### Sticky Header (Optional)

To make header sticky, wrap it in:

```jsx
<header className="sticky top-0 z-50 bg-primary-dark">
  <Header onMenuClick={handleMenuClick} />
</header>
```

---

## Utility Components

### Button Styles

Three pre-defined button styles in `src/index.css`:

#### Primary Button
```jsx
<button className="primary-btn">
  Click Me
  <ArrowRightIcon />
</button>
```

Styles:
- Background: Primary color
- Text: White
- Hover: 70% opacity
- With icon support

#### Secondary Button
```jsx
<button className="secondary-btn">
  Learn More
</button>
```

Styles:
- Background: Secondary color
- Text: Primary dark
- Hover: 70% opacity

#### Secondary Outline Button
```jsx
<button className="secondary-outline-btn">
  Get Started
</button>
```

Styles:
- Border: Secondary color
- Text: Primary dark
- Hover: Secondary background with 10% opacity

### Creating Custom Components

#### Feature Card

```jsx
function FeatureCard({ icon, title, description }) {
  return (
    <div className="p-6 rounded-lg border hover:shadow-lg transition">
      <div className="mb-4 text-primary">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
```

#### Pricing Card

```jsx
function PricingCard({ title, price, features, isPopular }) {
  return (
    <div className={`p-8 rounded-lg ${isPopular ? 'bg-primary-dark text-white' : 'border'}`}>
      <h6 className="font-bold text-xl">{title}</h6>
      <p className="font-bold text-2xl my-4">${price}</p>
      <ul className="space-y-4">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2">
            <CircleCheckBig size={14} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button className={isPopular ? 'primary-btn mt-6' : 'secondary-outline-btn mt-6'}>
        Get Started
      </button>
    </div>
  );
}
```

---

## Best Practices

1. **Props Validation**: Consider adding PropTypes for production
2. **Accessibility**: Use proper ARIA labels and semantic HTML
3. **Performance**: Memoize components with React.memo when needed
4. **Responsive**: Always test components on different screen sizes
5. **Consistency**: Maintain consistent spacing and styling patterns

## Need Help?

- Check main README.md
- Review example usage in `CarouselExample.jsx`
- Contact support: vigneshwaran7797@gmail.com

---

**Component Documentation v1.0**
