# 📸 Portfolio Setup Guide

## Important: Adding Your Profile Image

Your profile image needs to be placed in the same folder as your portfolio files.

### Method 1: Manual Save (Recommended)
1. Right-click on the image file you have
2. Select "Save As" or "Save Picture As"
3. Navigate to: `c:\Users\Lenovo\OneDrive\Desktop\profullo\`
4. Rename it to: `profile.jpg`
5. Save it

### Method 2: Copy & Paste
1. If you have the image file already
2. Copy it to the `profullo` folder
3. Rename it to `profile.jpg` (make sure extension is `.jpg`)

### Image Requirements:
- **Filename**: `profile.jpg`
- **Size**: Recommended 350x400px or any square/portrait format
- **Format**: JPG or PNG (change filename extension if PNG)
- **Location**: Same folder as index.html

## Folder Structure After Setup:
```
profullo/
├── index.html          ✓ Created
├── styles.css          ✓ Created
├── script.js           ✓ Created
├── profile.jpg         ← Add this
├── README.md           ✓ Created
└── setup-guide.md      ✓ Created
```

## 🚀 Features Added

### 10 Diverse Projects with Live Links:
1. ✅ AI-Based Student Result Prediction System
2. ✅ Full Stack E-Commerce Platform
3. ✅ Network Monitoring Dashboard
4. ✅ Cybersecurity Vulnerability Scanner
5. ✅ Personal Portfolio Website
6. ✅ Task Management System
7. ✅ Social Media Analytics Dashboard
8. ✅ Weather Forecast Application
9. ✅ File Encryption & Decryption Tool
10. ✅ Smart Home Automation System

### Enhanced Education Section:
- 🎓 BSc in Computer Science & Engineering (Dhaka International University)
- 📜 Higher Secondary Certificate (HSC) - Science Stream
- 📜 Secondary School Certificate (SSC) - Science Stream
- 🎖️ Certifications & Skills

### Special Features:
- ⭐ Project Features Display (🌟, 💳, 📊, 🔐, etc.)
- 🔗 Live Demo Links for each project
- 💻 GitHub Links to view project code
- 📱 Fully Responsive Design
- ✨ Smooth Animations
- 🎨 Beautiful Color Scheme (Green, Red, Black, Yellow, Blue)

## 📝 How to Update Content

### Edit Project Information:
1. Open `index.html`
2. Find the project you want to edit
3. Update the title, description, and technology tags
4. Update the GitHub link (replace with your repo)
5. Update the demo link (replace with your live demo URL)

### Edit Project Features:
- Find the line: `<div class="project-features">🌟 Feature 1 | Feature 2 | Feature 3</div>`
- Update the features to match your project

### Edit Social Media Links:
- All social media links are in the Contact section
- Links: LinkedIn, GitHub, Facebook, HackerRank, CodeForces, TryHackMe

## 🌐 Deploy Your Portfolio

### Option 1: GitHub Pages (Free & Easy)
```bash
# 1. Create a new GitHub repository named: username.github.io
# 2. Upload your portfolio files
# Your portfolio will be live at: https://username.github.io
```

### Option 2: Netlify (Free & Auto-Deploy)
1. Go to netlify.com
2. Connect your GitHub repository
3. Choose the profullo folder
4. Deploy with one click

### Option 3: Traditional Hosting
1. Upload to your web hosting via FTP
2. Access via your domain

## ✅ Checklist Before Deployment

- [ ] Add profile.jpg image
- [ ] Update project demo links
- [ ] Update GitHub links
- [ ] Verify all social media links
- [ ] Test on mobile devices
- [ ] Check all sections load properly
- [ ] Verify animations work smoothly

## 🎨 Customization Tips

### Change Colors
Edit `styles.css` (lines 6-12):
```css
:root {
    --primary-green: #22c55e;
    --primary-red: #ef4444;
    --primary-black: #0f172a;
    --primary-yellow: #eab308;
    --primary-blue: #3b82f6;
}
```

### Add More Projects
1. Copy a project card in HTML
2. Update title, description, and tech
3. Adjust the animation delay if needed

## 🔍 Testing Locally

### Python Server:
```bash
cd c:\Users\Lenovo\OneDrive\Desktop\profullo
python -m http.server 8000
# Then open: http://localhost:8000
```

### Node.js Server:
```bash
npm install -g http-server
http-server
# Then access: http://localhost:8080
```

## 💡 Pro Tips

1. **Compress Images**: Use TinyPNG to reduce image size
2. **Add Your Resume**: Update the resume download link
3. **SEO Optimization**: Portfolio is already optimized with semantic HTML
4. **Performance**: Lazy load images for faster loading
5. **Analytics**: Add Google Analytics to track visitors

## 🆘 Troubleshooting

### Image Not Showing?
- Check filename is exactly: `profile.jpg`
- Verify it's in the same folder as index.html
- Try refreshing the page (Ctrl+F5)

### Links Not Working?
- Ensure URLs are correct (starting with http:// or https://)
- Check for typos in the links

### Animations Not Smooth?
- Browser compatibility: Use Chrome, Firefox, Safari, or Edge
- Clear browser cache and refresh

### Project Cards Look Wrong?
- Zoom to 100% (Ctrl+0)
- Check your browser zoom level

## 📞 Support Resources

- **HTML Help**: https://www.w3schools.com/html/
- **CSS Help**: https://www.w3schools.com/css/
- **Deployment Help**: Netlify Docs, GitHub Pages Docs

---

**Last Updated**: February 16, 2026
**Portfolio Status**: ✅ Ready to Deploy
