# 🚀 Hiruni Praboda - Personal Portfolio Website

A modern, responsive, and fully functional personal portfolio website built with HTML5, CSS3, and Vanilla JavaScript. Designed to showcase your projects, skills, education, and professional achievements to potential employers and recruiters.

## ✨ Features

- **Responsive Design**: Mobile-first approach, fully responsive on all devices (mobile, tablet, laptop, desktop)
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Smooth Scrolling Navigation**: Easy navigation with active link highlighting
- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **About Section**: Professional summary with key highlights
- **Education Timeline**: Display of academic credentials and achievements
- **Skills Display**: Organized technical and soft skills with visual tags
- **Project Showcase**: Detailed project cards with technologies, features, and links
- **Achievements & Activities**: Recognition of awards and extracurricular involvement
- **Contact Form**: Functional contact form (with Formspree integration)
- **Download CV**: Direct CV download button
- **Social Media Integration**: Links to LinkedIn, GitHub, and Email
- **Scroll-to-Top Button**: Quick navigation for better UX
- **SEO Optimized**: Proper HTML structure and meta tags
- **Animations**: Smooth AOS (Animate On Scroll) animations
- **Print-Friendly**: Optimized styles for printing

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and accessibility
- **CSS3**: Modern styling with flexbox and grid
- **JavaScript (Vanilla)**: No dependencies, lightweight and fast
- **Bootstrap 5**: Responsive grid system (via CDN)
- **Font Awesome**: Icon library
- **AOS (Animate On Scroll)**: Scroll animations library
- **Formspree**: Form submission (optional, for GitHub Pages)

## 📁 File Structure

```
.
├── index.html          # Main HTML file
├── style.css          # All styling
├── script.js          # JavaScript functionality
├── resume.pdf         # Your CV (to be added)
└── README.md          # This file
```

## 🚀 Deployment on GitHub Pages

### Step 1: Prepare Your Repository

1. Ensure your repository is named: `username.github.io` (replace "username" with your GitHub username)
2. Clone the repository locally or push these files to your GitHub repository

### Step 2: Enable GitHub Pages

1. Go to your repository settings
2. Navigate to **Pages** section in the left sidebar
3. Under "Build and deployment", select:
   - **Source**: Deploy from a branch
   - **Branch**: main (or your default branch)
   - **Folder**: / (root)
4. Click Save

### Step 3: Add Your CV

1. Add your resume/CV as a PDF file named `resume.pdf` to the root directory
2. The "Download CV" button will automatically work

### Step 4: Set Up Contact Form (Optional)

To enable the contact form functionality:

1. Visit [Formspree.io](https://formspree.io/)
2. Create a free account and set up a new form
3. Copy your form ID (e.g., `f_12345`)
4. Open `script.js` and find this line (around line 110):
   ```javascript
   const formspreeEndpoint = 'https://formspree.io/f/YOUR_FORM_ID';
   ```
5. Replace `YOUR_FORM_ID` with your actual form ID
6. The contact form will now send submissions to your email

**Alternative**: Without Formspree, the form will fall back to opening the default email client.

## 🎨 Customization

### Update Personal Information

Edit `index.html` and update:
- **Name and Title**: Hero section
- **Contact Information**: Hero section and Contact section
- **Social Media Links**: Update href attributes
- **Project Details**: Update project cards with your information
- **Skills**: Add/remove skill tags
- **Education**: Update education cards
- **Achievements**: Modify achievements section

### Modify Colors

Edit `style.css` CSS variables section (top of file):
```css
:root {
    --primary-color: #0066ff;
    --secondary-color: #6366f1;
    /* ... other colors ... */
}
```

### Add Project Images

Replace placeholder icons with actual project images:
- Replace `.project-image-placeholder` content
- Use actual image URLs or local image files

## 📱 Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility

- Semantic HTML5 markup
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Color contrast compliance
- Alt text for images

## 📊 Performance

- Minified CSS and no external JavaScript frameworks
- Fast loading with CDN-based libraries
- Lazy loading support
- Optimized for Core Web Vitals

## 🔍 SEO

- Meta tags for description and keywords
- Open Graph meta tags (optional, can be added)
- Semantic HTML structure
- Mobile-friendly design
- Fast loading speed

## 📝 Content from CV

The portfolio includes all information from your CV:

- **Professional Profile**: Your introduction and career goals
- **Projects**: 
  - AI Hallucination Detection & Verification System (MERN Stack)
  - Toxic Comment Analyzer (NLP & AI/ML)
  - Laundry Management System (Java/Spring Boot)
  - GreenHouse Automation System (Arduino)
- **Education**: Your academic background
- **Technical Skills**: Programming languages, frameworks, tools
- **Awards**: Dean's List recognition
- **Extracurricular Activities**: Leadership and volunteer roles

## 🚨 Important Notes

1. **GitHub Pages**: This site is optimized for GitHub Pages and uses only client-side technology
2. **No Backend Required**: All functionality works without a backend server
3. **Contact Form**: Requires Formspree setup for email functionality
4. **HTTPS**: GitHub Pages automatically provides HTTPS
5. **Custom Domain** (Optional): You can connect a custom domain in repository settings

## 🎯 Optimization Tips for Recruiters

1. Keep project descriptions concise but impactful
2. Include links to live demos and GitHub repositories
3. Highlight technologies relevant to your target roles
4. Add metrics/results where possible (e.g., "improved accuracy by X%")
5. Keep your CV updated
6. Make contact easy and clear

## 📧 Support

For any issues with deployment or customization, refer to:
- [GitHub Pages Documentation](https://pages.github.com/)
- [HTML5 Documentation](https://html.spec.whatwg.org/)
- [Bootstrap Documentation](https://getbootstrap.com/docs/)
- [AOS Documentation](https://michalsnik.github.io/aos/)

## 📄 License

This portfolio template is free to use and modify. Feel free to customize it for your needs.

---

**Created**: May 2026
**Last Updated**: May 2026

Good luck with your job search! 🎉
