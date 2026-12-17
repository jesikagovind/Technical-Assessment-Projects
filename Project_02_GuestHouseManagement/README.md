# Guest House Management Application

## Project Overview
The Guest House Management Application is a web-based application developed to simplify guest house operations through separate Admin and User interfaces.

The application provides features for managing kitchen cleaning schedules, washing machine usage, bed availability, guest house location, and issue reporting.

## Technologies Used
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Browser LocalStorage

## Features

### 1. User Dashboard
- View guest house information.
- View kitchen cleaning schedules.
- Check washing machine availability.
- View bed availability.
- Raise maintenance issues.
- View guest house location.

### 2. Kitchen Cleaning Schedule
- View assigned cleaning tasks.
- View employee details and scheduled dates.
- Upload cleaning completion photographs.
- Submit cleaning completion.
- Request schedule changes.
- Track reschedule request status.

### 3. Washing Machine Monitoring
- Check machine availability.
- Start machine usage.
- Release the machine after use.
- Display current user information.
- View machine usage history.
- Prevent simultaneous usage through shared application state.

### 4. Bed Availability Management
- View total, available, and occupied beds.
- Display individual bed numbers and statuses.
- Allow administrators to add, edit, and delete beds.
- Update bed availability.
- Display updated availability in the User Panel.

### 5. Issue and Complaint Management
- Submit maintenance complaints.
- Select issue categories.
- Enter issue titles and descriptions.
- Upload optional issue photographs.
- View submitted issue history.
- Track issue status.

### 6. Admin Dashboard
- View management modules.
- Manage users and employee information.
- Assign and reschedule cleaning tasks.
- Monitor washing machine usage.
- Manage bed availability.
- View and manage reported issues.

### 7. HR Communication
- Forward issue details to HR through an email draft.
- Update issue status.
- Record HR responses.
- Save resolution details.
- Mark issues as resolved.
- Display updated issue status to users.

## Technologies and Tools
| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| Vite | Development server and build tool |
| LocalStorage | Browser-based data persistence |

## Installation and Setup

1. Install Node.js.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install dependencies:

```bash
npm install
```

5. Start the application:

```bash
npm run dev
```

6. Open the local URL displayed in the terminal.

## Data Storage and Simulation
- Browser LocalStorage is used to store application data.
- User information, cleaning schedules, washing machine status, bed details, and issue records are maintained in browser storage.
- Admin and User workflows are demonstrated using shared application state within the same browser.
- Data is not stored in a central server or MySQL database.
- Data sharing across different devices or browsers is not implemented.

## Limitations
- Backend API integration is not implemented.
- MySQL database connectivity is not implemented.
- Login authentication is demonstrated on the frontend and is not production-grade authentication.
- Actual email delivery is not implemented; forwarding an issue opens an email draft that must be sent manually.
- The guest house map uses a demonstration location.
- Physical washing machine hardware integration is not implemented.

## Conclusion
The Guest House Management Application demonstrates the main workflows required for managing guest house operations through separate Admin and User interfaces. It provides a responsive interface and interactive features using React.js and browser-based data storage.