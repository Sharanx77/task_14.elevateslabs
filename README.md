# 🔐 Secure Login System | LocalStorage Authentication - Task 14

**A functional frontend authentication system demonstrating user registration, secure credential handling, and session management using LocalStorage.**

### 🔴 **Live Demo:** [Click Here to View](https://sharanx77.github.io/task_14.elevateslabs/)

---

## 🚀 About The Project

**"Secure Login System"** was developed for the **Elevate Labs Web Development Internship (Task 14)**. This project builds a simulation of a real-world authentication flow. It allows users to register an account, log in with credentials, and access a protected dashboard. It serves as a practical demonstration of state management and input validation without a backend database.

### 🎯 Key Features
* **User Registration:** Captures user input (Name, Email, Password) and stores it securely in the browser using **LocalStorage**.
* **Authentication Logic:** Validates login credentials by comparing input against stored data in LocalStorage.
* **Session Management:** Simulates a persistent session, keeping the user logged in even after refreshing the page.
* **Protected Routes:** Implements logic to restrict access to the Dashboard page; unauthenticated users are automatically redirected to the Login page.
* **Dynamic UI Feedback:** Displays real-time success or error messages (e.g., "Invalid Credentials" or "Login Successful").
* **Logout Functionality:** Clears the user session and securely redirects back to the login screen.

---

## 🧰 Tech Stack

* **HTML5:** Semantic structure for Login and Registration forms.
* **CSS3:**
    * **Flexbox/Grid:** For centering forms and responsive layout.
    * **UI Design:** Modern input styling and button hover effects.
* **JavaScript (ES6+):**
    * **LocalStorage API:** Used as a pseudo-database for storing user objects and session flags.
    * **JSON Handling:** Uses `JSON.stringify()` and `JSON.parse()` to manage data storage.
    * **DOM Manipulation:** For toggling between forms and displaying error messages.
    * **Window Location:** Handles redirects between Login and Dashboard pages.
* **Development Tools:** VS Code, Git, and GitHub Pages.

---

## 🛠️ Technical Implementation Details
This project fulfills the specific requirements for Task 14:

* **Frontend-Only Auth:** Explicitly demonstrates how authentication works conceptually on the client side.
* **Data Persistence:** User credentials are saved in `localStorage` keys, allowing the data to survive browser refreshes.
* **Security Awareness:** While functional, the code includes comments acknowledging that storing passwords in LocalStorage is for **demonstration purposes only** and not for production environments.
* **Input Validation:** Logical checks ensure fields are not empty before processing requests.
* **Access Control:** The protected page contains an immediate script check to verify authentication status; if failed, it forces a redirect.


```
/Task_14_Login_System
├── index.html          # Login and Registration Forms (Entry Point)                                                                                                                                                 
├── style.css           # Styling for forms, inputs, and layout                                                                                                                                                      
├── script.js           # Auth logic, LocalStorage handling, and Validation                                                                                                                                          
└── README.md           # Project documentation
```

## 🔮 Future Roadmap
* ✅ **Phase 1:** (Completed) Basic Login/Register with LocalStorage.
* 🔄 **Phase 2:** Implement **Regex Validation** for email formats and strong passwords.
* 🔄 **Phase 3:** Specific **"Show/Hide Password"** toggle feature for better UX.
* 🔄 **Phase 4:** Migrate to a **Real Backend** (Node.js/Express) with hashed passwords (bcrypt) for true security.

---

## 👨‍💻 Author
**B Sharana Basava**
*Electronics and Communication Engineering Student*

* **LinkedIn:** [B Sharana Basava](https://www.linkedin.com/in/b-sharanabasava/)
* **GitHub:** [Sharanx77](https://github.com/Sharanx77)
* **Email:** [b.sharanabasava2006@gmail.com](mailto:b.sharanabasava2006@gmail.com)

---

## 🙌 Acknowledgments
* **Elevate Labs** for the task guidelines on authentication flows.
* **MDN Web Docs** for documentation on the Web Storage API.
* **Gemini AI** for assistance with logic flow and documentation structure.
