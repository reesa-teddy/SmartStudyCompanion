Smart Study Companion

Smart Study Companion is a full-stack web application designed to help students manage their daily study activities and improve productivity. It integrates task management, time tracking, note-taking, and motivational features into a single platform.



Overview

The application provides a structured environment for students to organize their work, stay focused, and maintain consistency. It includes features such as a to-do list, focus timer, notes section, and motivational quotes, along with a user authentication system and persistent data storage.



Features

* Task management system with add, update, and delete functionality
* Focus timer (Pomodoro-style) with adjustable duration
* Notes section with auto-save functionality
* Daily motivational quotes (API-based with fallback support)
* User authentication (login and registration)
* Persistent data storage using MySQL
* Theme customization with multiple styles
* Study reminders and notification system



Tech Stack

 Frontend

* HTML
* CSS
* JavaScript

 Backend

* PHP

 Database

* MySQL

 Additional Tools

* REST APIs (for quotes)
* LocalStorage (for client-side persistence)

---

System Workflow

1. User registers or logs into the system
2. User accesses the dashboard with available tools
3. Tasks are managed through the to-do module
4. Focus timer helps track study sessions
5. Notes are saved automatically during use
6. Quotes are fetched dynamically or loaded from fallback data
7. User data is stored and retrieved from the database

---

Installation

```bash
git clone https://github.com/your-username/smart-study-companion.git
cd smart-study-companion
```

 Setup Backend (PHP + MySQL)

1. Place the project folder inside your local server directory (e.g., `htdocs` for XAMPP)
2. Start Apache and MySQL
3. Create a database in phpMyAdmin
4. Import the provided `.sql` file
5. Update database connection settings in the PHP files

 Run the Application

Open your browser and navigate to:

```
http://localhost/smart-study-companion
```



Use Cases

* Managing daily study tasks
* Improving focus using timed sessions
* Organizing notes efficiently
* Maintaining study consistency with reminders
* Accessing motivational content during study sessions



Future Improvements

* Advanced analytics for productivity tracking
* Achievement and reward system
* Enhanced notification controls
* Mobile-friendly or app-based version
* AI-based study recommendations



Author

Reesa Teddy

Independently designed and developed the complete application, including frontend, backend, database integration, and feature implementation.


