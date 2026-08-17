# TaskFlow

A full-stack **task and workflow management application** built using **Spring Boot, React, MySQL, and Tailwind CSS** to manage task assignment, tracking, and approval within an organization. The system implements **JWT-based authentication**, **role-based access control**, and a **Maker-Checker workflow** to provide secure and controlled task operations.

---

##  Features

- Secure authentication using **JWT** and **Spring Security**
- **Role-Based Access Control (RBAC)** for Admin and User roles
- Create, assign, update, and track tasks
- Update task status and priority
- Dashboard with task progress tracking
- **Task Comments** for collaboration and discussions
- **File Attachments** for uploading and managing files associated with tasks
- **Task History** for maintaining an audit trail of task actions and status changes
- **Maker-Checker approval workflow** for:
  - Task creation
  - Task assignment
  - Task status updates
- RESTful APIs for frontend-backend communication
- Responsive frontend built with **React** and **Tailwind CSS**
- MySQL database with **Spring Data JPA** and **Hibernate**

---

##  Tech Stack

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT
- Maven

### Frontend
- React
- Tailwind CSS
- Axios

### Database
- MySQL

### Tools
- Git
- GitHub
- Postman

---


##  Workflow

1. User logs in using valid credentials.
2. Spring Security authenticates the user.
3. A JWT token is generated and returned.
4. The frontend includes the token in the `Authorization` header for protected requests.
5. Users submit requests to create tasks, assign tasks, or update task status.
6. Requests remain in **Pending** state.
7. Admin reviews the request.
8. Upon approval, the requested changes are applied to the task.

---

##  Database Entities

- User
- Task
- ChangeRequest
- TaskComment

---

##  API Modules

### Authentication
- Register User
- Login User

### Task Management
- Create Task
- Get Tasks
- Update Task
- Assign Task
- Update Task Status
- Add Task Comment
- View Task Comments

### Approval Workflow
- Create Change Request
- Approve Request
- Reject Request

### Dashboard
- Task Progress
- Task Statistics

---

##  Security Features

- JWT Authentication
- BCrypt Password Hashing
- Spring Security
- Role-Based Authorization
- Protected REST APIs

---

##  Getting Started

### Clone the Repository

```bash
git clone https://github.com/raunakmeher/task-management-system.git
```

### Backend

```bash
cd backend
mvn spring-boot:run
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

##  Future Enhancements

- Email and in-app notifications for task assignments, approvals, rejections, and status changes
- Automated reminders for pending approvals and overdue tasks
- Advanced analytics and reporting for task performance and workflow metrics

---

##  Author

**Raunak Meher**
