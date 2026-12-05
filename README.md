# Dr. Davis Munene Portfolio

A static page. No build step. Open index.html in a browser to preview it.

## Files
- content.js: every word, project, skill, certification and date on the page. Edit this file.
- index.html: layout and styling. You should not need to change it.
- Dr_Davis_Munene_CV.pdf: the CV behind the Download CV buttons. Replace it with a newer file of the same name.
- images/og.jpg: the 1200 x 630 preview shown when the link is pasted into LinkedIn or a form.
- images/davis.jpg: passport-style portrait, 4:5 ratio (640 x 800). Replace it with another file of the same name and shape.

## Editing
Open content.js. It is organised in sections:
- profile: name, headline, target line, and the summary paragraphs
- stats, researchFocus, targetRoles
- projects: one entry per project. Each has title, area, period, role, summary, approach, outcomes and skills. Skill levels are Expert, Advanced or Working.
- experience, skillGroups, certifications, education
- contact: the GitHub row is hidden. To show it, add the row back in index.html.
- Certification years are placeholders placed within the matching resume role. Correct them before you host.

Keep each project's period and role matched to the job or degree it was done in.
To add a project, copy an existing block inside the projects list and edit it.
To remove one, delete its block.

## Put it online (Vercel, free)
1. Go to https://vercel.com/new and sign in.
2. Drag this folder onto the page, or import it from GitHub after you push it.
3. Vercel detects a static site. Click Deploy.
4. You get a link like https://your-name.vercel.app.

Netlify, GitHub Pages and Cloudflare Pages work the same way: upload the folder.
