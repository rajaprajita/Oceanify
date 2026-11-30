# 🌊 Oceanify

<h3 align="center">AI-Powered College Assistant</h3>

<p align="center">
  <em>Making college life smarter, simpler, and more connected.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-22-ED8B00?style=flat-square&logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring%20Boot-Backend-6DB33F?style=flat-square&logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/HTML5-Frontend-E34F26?style=flat-square&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=flat-square&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-Frontend-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
</p>

---

## ✦ Overview

**Oceanify** is a full-stack AI-powered college assistant designed to make college-related information more accessible through a centralized and interactive platform.

It brings together AI-powered conversations, academic assistance, college announcements, chat history, and administrative functionality in one application.

The idea behind Oceanify is simple: students should spend less time searching for information and more time focusing on what matters.

Built using **Java 22, Spring Boot, MongoDB, and modern web technologies**, Oceanify aims to create a smarter and more connected digital campus experience.

---

## ✨ Features

### 🤖 Intelligent Chat Assistant
- Interactive conversational interface.
- Designed to assist with college-related queries.
- AI integration for natural-language responses.

### 📚 Academic Assistance
- Frequently Asked Questions (FAQs).
- Academic information and student support.
- Assistance with attendance and examination-related queries.

### 📢 Notices & Events
- Centralized college announcements.
- Important updates and event information.

### 💬 Conversation History
- Access previous conversations.
- Maintain continuity across chatbot interactions.

### 🛡️ Admin Dashboard
- Dedicated administrative interface.
- Search user accounts using names or email addresses.
- Administrative user management capabilities.

### 🌊 Ocean-Inspired Interface
- Modern dashboard design.
- Animated water-inspired visual elements.
- Clean layout and interactive navigation.
- Login interface and personalized dashboard experience.

---

## 🧰 Technology Stack

| Category | Technologies |
|:--|:--|
| Language | Java 22 |
| Backend | Spring Boot |
| Database | MongoDB |
| Frontend | HTML5, CSS3, JavaScript |
| AI Integration | Gemini / OpenAI API |
| Build Tool | Maven |
| Development Environment | Visual Studio Code |

---

## 🏗️ How It Works

Oceanify follows a full-stack architecture designed to connect the user interface, backend services, database, and AI capabilities.

```text
             ┌──────────────────────┐
             │        USER          │
             └──────────┬───────────┘
                        │
                        ▼
             ┌──────────────────────┐
             │    FRONTEND          │
             │  HTML, CSS, JS       │
             └──────────┬───────────┘
                        │
                        ▼
             ┌──────────────────────┐
             │    SPRING BOOT       │
             │      BACKEND         │
             └──────┬────────┬──────┘
                    │        │
                    ▼        ▼
             ┌──────────┐ ┌───────────┐
             │ MongoDB  │ │ AI Service│
             │ Database│ │ API       │
             └──────────┘ └───────────┘
```

*Conceptual architecture of the application.*

---

## 📁 Project Structure

```text
Oceanify/
│
├── backend/
│   └── backend/
│       ├── src/
│       │   └── main/
│       │       ├── java/
│       │       │   └── ...
│       │       └── resources/
│       │           └── application.properties
│       └── pom.xml
│
├── frontend/
│   ├── dashboard.html
│   ├── index.html
│   ├── login.html
│   ├── style.css
│   ├── ui.js
│   └── terms.html
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run Oceanify locally.

### Prerequisites

Make sure you have:

- [Java JDK 22](https://www.oracle.com/java/technologies/downloads/)
- [MongoDB](https://www.mongodb.com/try/download/community)
- [Git](https://git-scm.com/downloads)
- [Visual Studio Code](https://code.visualstudio.com/) (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/rajaprajita/Oceanify.git
```

### 2. Navigate to the Project

```bash
cd Oceanify
```

### 3. Configure the Database

Make sure MongoDB is running and configure the database connection in the backend configuration.

### 4. Run the Backend

Navigate to the backend directory:

```powershell
cd backend/backend
```

Start the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

### 5. Launch the Frontend

Open the `frontend` folder in Visual Studio Code.

Launch the appropriate HTML entry page using Live Server or another local development server.

---

## 🔐 Configuration & Security

If your application uses external AI services or database credentials:

- Store API keys securely using environment variables.
- Avoid hardcoding sensitive credentials.
- Never commit private keys, passwords, or database credentials to GitHub.
- Configure only the services required by your application.

Example configuration placeholders:

```env
MONGODB_URI=your_mongodb_connection
GEMINI_API_KEY=your_api_key
OPENAI_API_KEY=your_api_key
```

---

## 🚀 Future Roadmap

Oceanify is an evolving project. Potential improvements include:

- [ ] Retrieval-Augmented Generation (RAG) for more context-aware academic assistance.
- [ ] Personalized student dashboards.
- [ ] Real-time college notifications.
- [ ] Advanced academic analytics.
- [ ] Improved chatbot context retention.
- [ ] Enhanced role-based access control.
- [ ] Better mobile responsiveness.

---

## 🎯 The Vision

We believe accessing college information should be simple, fast, and convenient.

Oceanify aims to bring students, academic resources, and intelligent assistance together through one unified digital experience.

**Less searching. More learning. A smarter campus.**

---

## 👩‍💻 About the Developer

**Aprajita Raj**

B.Tech — Computer Science Engineering (Data Science)  
KIIT University

<p>
  <a href="https://github.com/rajaprajita">
    <img src="https://img.shields.io/badge/GitHub-rajaprajita-181717?style=for-the-badge&logo=github" />
  </a>
</p>

---

<p align="center">
  🌊 <strong>OCEANIFY</strong>
  <br />
  <em>Navigate College Life Smarter.</em>
  <br /><br />
  Built with 💙 and a passion for technology.
</p>
