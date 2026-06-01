# 🚀 Quick Setup Guide - Portfolio Website

Welcome! This guide will help you get your portfolio website up and running quickly.

## ✅ Prerequisites

- A GitHub account
- Your CV/Resume as a PDF file
- Updated information from your CV

## 📋 Step-by-Step Setup

### 1️⃣ Update Your Personal Information

Open `index.html` and update the following sections:

#### Hero Section (Lines 72-78)
- Change "Hiruni Praboda Udumulla" to your name
- Update "Software Engineering Undergraduate" to your title
- Update the description text

#### Contact Information (Lines 408-425)
- Update email: `hirunipraboda728@gmail.com`
- Update phone: `+94 71 487 2297`
- Update location: `Kottawa, Sri Lanka`

#### Social Media Links
- Replace LinkedIn link (Line 77, 421)
- Replace GitHub link (Line 78, 422)

### 2️⃣ Update Education Section

Edit the Education Section (Lines 152-189):
- Update university/institute names
- Update program names
- Ensure dates are correct
- Add or remove education entries as needed

### 3️⃣ Add/Update Skills

Edit the Skills Section (Lines 207-259):
- Add your technical skills in each category
- Modify skill tags to match your expertise
- Remove irrelevant skills

### 4️⃣ Update Projects

Edit the Projects Section (Lines 272-399):
- Update project titles
- Modify project descriptions
- Change technologies used
- Add links to GitHub repositories
- Add links to live demos

**Project Card Structure** (for reference):
```html
<div class="col-lg-6 mb-4" data-aos="fade-up">
    <div class="project-card">
        <!-- Project details here -->
    </div>
</div>
```

### 5️⃣ Update Achievements & Activities

Edit the Achievements Section (Lines 410-460):
- Update awards and recognitions
- Modify dates for extracurricular activities
- Add or remove activities as needed

### 6️⃣ Add Your Resume/CV

1. Name your PDF file: `resume.pdf`
2. Place it in the root directory (same folder as `index.html`)
3. The "Download CV" button will automatically work

### 7️⃣ Set Up Contact Form (Optional but Recommended)

To enable email functionality:

1. Visit **[Formspree.io](https://formspree.io/)**
2. Sign up (free account)
3. Create a new form:
   - Name: "Portfolio Contact Form"
   - Email: Your email address
4. Copy your form ID (format: `f_xxxxxxxx`)
5. Open `script.js` (Line 110)
6. Find this line:
   ```javascript
   const formspreeEndpoint = 'https://formspree.io/f/YOUR_FORM_ID';
   ```
7. Replace `YOUR_FORM_ID` with your Formspree ID
8. Save the file

Example:
```javascript
const formspreeEndpoint = 'https://formspree.io/f/f_1a2b3c4d';
```

### 8️⃣ Customize Colors (Optional)

Edit `style.css` (Top of file, Lines 1-20):

```css
:root {
    --primary-color: #0066ff;        /* Change main blue */
    --secondary-color: #6366f1;      /* Change secondary purple */
    --success-color: #10b981;        /* Change green */
    /* ... modify as needed ... */
}
```

Popular color combinations:
- **Blue & Purple**: `#0066ff` & `#6366f1`
- **Orange & Red**: `#ff6b35` & `#f7931e`
- **Green & Teal**: `#10b981` & `#06b6d4`

### 9️⃣ Deploy to GitHub Pages

1. Ensure your repository is named: `username.github.io`
   - Replace "username" with your actual GitHub username
   
2. Push all files to the `main` branch:
   ```bash
   git add .
   git commit -m "Initial portfolio website"
   git push origin main
   ```

3. Wait 1-2 minutes

4. Visit: `https://username.github.io`

✨ Your portfolio is now live!

## 🎨 Customization Tips

### Change Font
In `style.css`, find this line:
```css
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
```
Replace with your preferred font (must be web-safe or use Google Fonts)

### Add Project Images
Replace placeholder icons with real images:
```html
<img src="path/to/your/image.jpg" alt="Project image">
```

### Modify Navigation
Edit navbar links in `index.html` (Lines 29-37)

### Change Animations Speed
In `script.js`, find AOS configuration (Line 13):
```javascript
duration: 1000,  // Change duration in milliseconds
```

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| Portfolio not showing up | Wait 2-3 minutes, then hard refresh (Ctrl+F5) |
| Contact form not working | Verify Formspree ID is correct in script.js |
| Colors not changing | Clear browser cache (Ctrl+Shift+Delete) |
| Images not showing | Check file paths are correct |
| Mobile view looks wrong | Check viewport meta tag in index.html |

## 📱 Testing Before Deployment

1. Open `index.html` directly in your browser
2. Test all navigation links
3. Test download CV button
4. Check responsiveness (open DevTools: F12)
5. Test on mobile device or use Chrome DevTools mobile view

## 🚀 Advanced Customization

### Add Google Analytics
Add this to `index.html` before `</head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```
Replace `GA_ID` with your Google Analytics ID

### Add Custom Domain
1. Buy a domain (Namecheap, GoDaddy, etc.)
2. Go to GitHub repository → Settings → Pages
3. Under "Custom domain", enter your domain
4. Follow domain provider's instructions to set up CNAME record

### Enable HTTPS with Custom Domain
GitHub automatically enables HTTPS if you add a custom domain

## 📞 Support Resources

- **GitHub Pages Help**: https://docs.github.com/en/pages
- **Bootstrap Docs**: https://getbootstrap.com/docs/
- **AOS Library**: https://michalsnik.github.io/aos/
- **Formspree Help**: https://formspree.io/help/

## ✨ Pro Tips

1. **Add keywords** to meta description for better SEO
2. **Include links** to GitHub repos in project descriptions
3. **Add screenshots** or gifs of your projects
4. **Update regularly** with new projects and skills
5. **Get feedback** from peers and mentors
6. **Monitor analytics** to see what resonates with visitors

## 🎯 Next Steps

After deployment:
1. ✅ Test all links and functionality
2. ✅ Share your portfolio URL with recruiters
3. ✅ Add it to your resume/CV
4. ✅ Share on social media (LinkedIn, Twitter, etc.)
5. ✅ Continuously update with new projects

---

**Need Help?**
- Check PORTFOLIO_README.md for detailed documentation
- Review the code comments in each file
- Visit the resource links above

Good luck with your portfolio launch! 🎉
