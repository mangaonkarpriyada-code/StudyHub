# StudyHub – Online Learning Resource Platform

## Introduction

StudyHub is an online learning resource platform developed as part of my Full Stack Development project during my learning journey with Lenovo.

The main purpose of StudyHub is to provide students with a simple and organized platform where they can explore useful learning resources and improve their knowledge. It aims to make learning resources easier to access and help students continue their learning journey.

## Why I Created StudyHub

I created StudyHub because many students face difficulties finding useful and organized learning materials online. Learning resources are available on different websites and platforms, which can make it difficult for students to find the right material.

Through StudyHub, I wanted to create a platform where students can easily explore learning resources in one place. This project also gave me an opportunity to apply my technical knowledge and improve my skills in full stack web development.

## Problem Statement

Students often struggle to find organized and accessible learning resources. Learning materials are scattered across different websites, making it time-consuming for students to search for useful content.

There is a need for a simple online platform that helps students discover and access learning resources easily.

## Proposed Solution

StudyHub provides an online platform where students can explore learning resources through a simple and user-friendly interface.

The platform includes user registration, login, a dashboard, and a learning resources section. It aims to make the learning experience more organized and accessible.

## Objectives

- To develop a user-friendly online learning platform.
- To provide students with easy access to learning resources.
- To implement user registration and login functionality.
- To understand frontend and backend development.
- To connect a web application with a database.
- To improve practical full stack development skills.

## Features

- **Home Page:** Introduces the StudyHub platform.
- **Learning Resources:** Displays learning resources for students.
- **About Page:** Provides information about the project.
- **User Registration:** Allows new users to create an account.
- **User Login:** Allows registered users to log in securely.
- **Dashboard:** Provides access to the user dashboard after login.
- **Authentication:** Uses password hashing and JWT-based authentication.
- **Logout:** Allows users to securely log out.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Other Tools and Libraries
- Visual Studio Code
- npm
- bcryptjs
- JSON Web Token (JWT)
- Git and GitHub

## Project Screenshots

### Home Page
![StudyHub Home Page](screenshots/home.png)

### Learning Resources Page
![StudyHub Resources Page](screenshots/resources.png)

### About Page
![StudyHub About Page](screenshots/about.png)

### Login Page
![StudyHub Login Page](screenshots/login.png)

### Sign Up Page
![StudyHub Sign Up Page](screenshots/signup.png)

## Sustainable Development Goal (SDG)

This project is aligned with **United Nations Sustainable Development Goal 4: Quality Education**.

SDG 4 focuses on ensuring inclusive and equitable quality education and promoting lifelong learning opportunities for all.

StudyHub supports this goal by providing students with an online platform to explore learning resources and support their educational journey.

## Learning Outcomes

While developing this project, I gained practical experience in:

- Creating web pages using HTML and CSS.
- Adding interactivity using JavaScript.
- Developing backend functionality using Node.js and Express.js.
- Connecting a web application to MongoDB.
- Implementing user registration and login.
- Understanding password hashing and authentication.
- Organizing a full stack project.
- Using GitHub for project management and version control.

## Future Scope

In the future, StudyHub can be improved by adding:

- More learning resources and study materials.
- Search and filter functionality.
- Resource categories based on subjects.
- Video tutorials and downloadable notes.
- User profile management.
- Bookmarking favourite resources.
- An admin panel to manage learning resources.

## How to Run the Project

Follow these steps to run StudyHub on your local computer.

### 1. Clone the Repository

```bash
git clone https://github.com/mangaonkarpriyada-code/StudyHub.git
```

### 2. Open the Project Folder

```bash
cd StudyHub
```

If your project files are inside another `StudyHub` folder, open the inner folder containing `package.json` and `server.js`.

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory and add the required configuration:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/studyhub
JWT_SECRET=your_secret_key
```

Use your own secret key. Do not upload your actual `.env` file to GitHub.

### 5. Start the Server

```bash
npm start
```

### 6. Open the Application

Open your browser and visit:

http://localhost:3000

Make sure MongoDB is running before starting the application.

## Project Structure

```text
StudyHub/
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── index.html
│
├── src/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── User.js
│   └── routes/
│       ├── authRoutes.js
│       └── resourceRoutes.js
│
├── data/
│   └── README.txt
│
├── screenshots/
│   ├── home.png
│   ├── resources.png
│   ├── about.png
│   ├── login.png
│   └── signup.png
│
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Acknowledgement

I would like to express my sincere gratitude to Lenovo for providing me with the opportunity to learn and develop my technical skills through this learning journey.

I am also thankful to everyone who supported and guided me during the development of this project.

## Conclusion

StudyHub is a step towards making online learning resources easier to explore and access. Developing this project helped me understand how frontend, backend, and database technologies work together to create a full stack web application.

This project has improved my practical development skills and motivated me to continue learning and building more useful applications.

---

**Project Name:** StudyHub – Online Learning Resource Platform

**Project Type:** Full Stack Development Project

**Developer:** Priyada Kishor Mangaonkar

**GitHub Repository:** https://github.com/mangaonkarpriyada-code/StudyHub