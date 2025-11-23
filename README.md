# Smart Study Companion (GitHub-Optimized Clean Version)

A clean, portfolio-ready full-stack project for student productivity.
Includes: Login/Register, To-Do (CRUD), Notes (auto-save), Focus Timer, Quotes (API + offline fallback), Theme switcher, and study reminders.

## Quick setup (local)
1. Install PHP and MySQL (XAMPP, WAMP, MAMP, or LAMP).
2. Create database:
   - Run `sql/init.sql` in your MySQL client.
3. Update DB credentials in `backend/db.php`.
4. Put `public/` as your web root or configure server to serve it and allow `backend/` PHP endpoints.
5. Start the server and open `public/index.html` in browser.

## GitHub push (quick)
1. Unzip the project.
2. In project root:
```bash
git init
git add .
git commit -m "Initial: Smart Study Companion (clean)"
# Create a repo on GitHub, then:
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

## Notes
- This repo is a starter/demo. Add HTTPS, CSRF protection, input validation, and other production hardening before public deployment.
- Contact Kuttan (assistant) for extra features or CI setup.
