# Employee Door Locking Access Management System

## 1. Project Overview

The Employee Door Locking Access Management System is a frontend web application designed to help administrators manage employee information and control door access permissions.

The application allows administrators to view employee records, add new employees, edit existing details, and enable or disable door access. It provides a simple and user-friendly dashboard for managing employee access permissions.

## 2. Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Browser LocalStorage

## 3. Implemented Features

### Admin Dashboard
- Displays employee summary information.
- Shows employees with allowed and denied access.
- Displays registered RFID card information.

### Employee Management
- View employee details.
- Add new employees.
- Edit existing employee information.
- Search employees by name or employee ID.
- Filter employee records.

### Door Access Management
- Enable or disable employee door access.
- Maintain Allowed and Not Allowed access statuses.
- Display access status clearly.

### Form Validation
- Validate required fields.
- Prevent duplicate employee IDs.
- Prevent duplicate RFID numbers.
- Display success and error messages.

### Admin Login
- Admin login with username and password validation.
- Displays an error message for invalid credentials.
- Maintains login status using browser LocalStorage.

## 4. Demo Credentials

The application uses the following fixed credentials for Admin login.

| Field | Credentials |
|---|---|
| Username | `admin` |
| Password | `admin123` |

### How to Login

1. Run the application using the setup instructions.
2. Open the application in your browser.
3. Enter username: `admin`.
4. Enter password: `admin123`.
5. Click **Login** to access the Admin Dashboard.

## 5. Project Structure

```text
Project_01_Door_Locking_System/
├── src/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── public/
├── index.html
├── package.json
└── README.md
```

## 6. Installation and Setup

### Prerequisites
- Node.js
- npm
- Visual Studio Code (recommended)

### Steps to Run the Project

1. Extract the project ZIP file.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install the required dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL displayed in the terminal.
7. Login using the demo credentials provided above.

## 7. Scope, Limitations and Simulations

- This project is implemented as a frontend-only application using React.
- No backend API or database connectivity is implemented.
- Login authentication is demonstrated through frontend credential validation.
- Login status is maintained using browser LocalStorage.
- Employee and door access information is demonstrated through frontend application data.
- Physical RFID readers and door controllers are not integrated.
- Real hardware communication and physical door locking operations are not implemented.
- Door access management is demonstrated through simulated application actions.

## 8. Conclusion

This project demonstrates employee management and door access permission control through a responsive and user-friendly web application. It provides an understanding of how digital access management systems can be organized and managed through a web-based interface.