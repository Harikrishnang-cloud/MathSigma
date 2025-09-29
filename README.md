MathSigma is a Node.js/Express web app for learning Math and CS topics with a clean EJS templating setup. It uses express-ejs-layouts with Bootstrap, Font Awesome, and MathJax for rendering math formulas. 
Core routes include 
routes/index.js
 (home with featured topics and JS notes), 
routes/auth.js
 (mock login/register with session-based auth), and 
routes/admin.js
 (admin dashboard placeholders). Static assets are served from 
public/
 with client logic in 
public/js/app.js
 and styles in 
public/css/styles.css
. The project is session-enabled and currently uses in-memory data, with mongoose included for a future MongoDB integration.                 ~ Developed By HARIKRISHNAN G
