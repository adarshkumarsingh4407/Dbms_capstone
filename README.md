Healthcare Management System

DBMS Capstone – Project 2

Node.js + Express (backend), MySQL (database), HTML/CSS/JS (frontend).

There are three separate sections: Admin, Doctor, and Patient. Each section has its own login role and its own page.

Folders

database/   schema, data, views, procedures, triggers, users, indexes (.sql)
backend/    server.js, config, middleware, routes (auth, admin, doctor, patient)
frontend/   index.html (login), admin/, doctor/, patient/, css/, js/

## Setup

### 1. Database 
1. `database/schema.sql`
2. `database/data.sql`
3. `database/views.sql`
4. `database/procedures.sql`
5. `database/triggers.sql`
6. `database/users.sql`   (login table)
7. `database/indexes.sql`


### 2. Backend
```
Setup (First Time)

1. Database (In MySQL Workbench, click the ⚡ Execute button for each file in this order)

1. "database/schema.sql"
2. "database/data.sql"
3. "database/views.sql"
4. "database/procedures.sql"
5. "database/triggers.sql"
6. "database/users.sql" (login table)
7. "database/indexes.sql"

If you have already executed files 1 to 5, execute only files 6 and 7.

2. Backend

1. Open "backend/.env" and enter your MySQL root password after "DB_PASSWORD=".
2. In the VS Code terminal, run:

cd backend
npm install
npm run seed
npm start
```
`npm run seed`

### 3. Browser
`http://localhost:5000`

Run "npm run seed" only once (it creates the login users).

3. Browser


## DBMS concepts
- Tables with PK, FK, UNIQUE, CHECK, ENUM, NOT NULL (3NF)
- Views: `dept_report`, `upcoming_appointments`, `billing_status`
- Function `get_bill_total`, procedures `generate_bill`, `patient_summary`
- Triggers: purani date/double booking rokna, zyada payment rokna, bill auto Paid
- Indexes: `indexes.sql`
- Joins, GROUP BY, subqueries, transactions (patient register)
Open:

http://localhost:5000

The frontend is served from the same server.

Demo Logins

Section| Username| Password
Admin| admin| admin123
Doctor| doctor1 ... doctor6| doctor123
Patient| patient1 ... patient8| patient123

New patients can create their own accounts from the login page by clicking “Create an Account.”

What Each Role Can Do

Admin

- Dashboard
- Patients (search and add)
- Doctors (add)
- Appointments (book, complete, and cancel)
- Billing and payments
- Department-wise reports

Doctor

- View their own appointments
- View their own patients
- Consultation (medical history, diagnostic tests, and prescriptions)
- A bill is automatically generated when an appointment is completed.

Patient

- Profile and medical history
- Book or cancel appointments
- View prescriptions
- View test reports
- Pay bills

DBMS Concepts Used

- Tables with PK, FK, UNIQUE, CHECK, ENUM, and NOT NULL constraints (3NF)
- Views: "dept_report", "upcoming_appointments", "billing_status"
- Function: "get_bill_total"
- Stored procedures: "generate_bill", "patient_summary"
- Triggers: prevent past-date appointments and double booking, prevent excessive payments, automatically mark bills as Paid
- Indexes: "indexes.sql"
- Joins, GROUP BY, subqueries, and transactions (patient registration)
