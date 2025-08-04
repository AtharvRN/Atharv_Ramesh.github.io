# Academic Website

A modern, responsive academic personal website built with HTML, CSS, and JavaScript. Inspired by the clean aesthetics of academic portfolios like al-folio.

## 🌟 Features

- **Responsive Design**: Looks great on desktop, tablet, and mobile devices
- **Modern UI**: Clean, academic-style design with smooth animations
- **Single Page**: All sections accessible via smooth scrolling navigation
- **Interactive Elements**: Hover effects, animations, and mobile-friendly navigation
- **Academic Focus**: Sections for About, Publications, Projects, and Blogs
- **Performance Optimized**: Fast loading with efficient CSS and JavaScript

## 📁 File Structure

```
/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── serve.sh           # Local server script
├── README.md          # This file
└── README-images.md   # Image guidelines
```

## 🚀 Quick Start

### Method 1: Simple File Opening
1. Open `index.html` directly in your web browser
2. The website will work, but some features might be limited

### Method 2: Local Server (Recommended)
1. Open Terminal in the project directory
2. Run the server script:
   ```bash
   ./serve.sh
   ```
3. Open http://localhost:8000 in your browser

### Method 3: Python Server
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### Method 4: VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📝 Customization

### 1. Personal Information
Edit the following in `index.html`:

- **Name**: Update the `.name` element
- **Title**: Modify the `.title` element  
- **Bio**: Replace lorem ipsum text in the `.bio` section
- **Contact**: Update email and location in `.contact-info`
- **Social Links**: Add your actual social media URLs

### 2. Publications
Replace the sample publications in the `#publications` section:
- Update titles, authors, venues, and descriptions
- Add real PDF/code/citation links
- Remove or add publication cards as needed

### 3. Projects  
Customize the `#projects` section:
- Replace project titles and descriptions
- Update technology tags
- Add real GitHub/demo links
- Replace placeholder images

### 4. Blog Posts
Modify the `#blogs` section:
- Update blog titles and excerpts
- Change dates and categories
- Add real blog post links

### 5. Images
Replace placeholder images:
- `profile-placeholder.jpg` - Your professional photo
- `project-placeholder-*.jpg` - Your project screenshots
- See `README-images.md` for detailed guidelines

### 6. Colors and Styling
Customize the design in `styles.css`:
- **Primary Color**: Change `#3b82f6` to your preferred color
- **Fonts**: Modify the Google Fonts import and font-family
- **Layout**: Adjust grid layouts and spacing

## 🎨 Style Guide

The website uses a modern academic color scheme:
- **Primary Blue**: `#3b82f6`
- **Dark Gray**: `#1f2937`
- **Medium Gray**: `#4b5563`
- **Light Gray**: `#f8fafc`
- **White**: `#ffffff`

Typography:
- **Font Family**: Inter (Google Fonts)
- **Headings**: 600-700 weight
- **Body**: 400-500 weight

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 📋 TODO / Enhancements

- [ ] Add actual content and images
- [ ] Set up contact form functionality
- [ ] Add blog CMS integration
- [ ] Implement dark mode toggle
- [ ] Add Google Analytics
- [ ] Optimize for SEO
- [ ] Add print stylesheet

## 🤝 Contributing

This is a personal website template. Feel free to fork and customize for your own use.

## 📄 License

MIT License - feel free to use this template for your own academic website.

## 🙏 Acknowledgments

- Inspired by the [al-folio](https://github.com/alshedivat/al-folio) academic theme
- Built with modern web standards and best practices
- Typography using Inter font family

## 📞 Support

If you need help customizing this website, you can:
1. Check the comments in the code files
2. Refer to the customization sections above
3. Use browser developer tools to inspect and modify elements

---

**Happy coding! 🚀**
