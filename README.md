# Healthcare Management System (DBMS Capstone - Project 2)

Node.js + Express (backend), MySQL (database), HTML/CSS/JS (frontend).

## Folders
```
database/   schema, data, views, procedures, triggers, users, indexes (.sql)
backend/    server.js, config, middleware, routes (auth, admin, doctor, patient)
frontend/   index.html (login), admin/, doctor/, patient/, css/, js/
```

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
cd backend
npm install
npm run seed
npm start
```
`npm run seed`

### 3. Browser
`http://localhost:5000`

## Demo logins
| Section | Username | Password |
|---------|----------|----------|
| Admin   | admin    | admin123 |
| Doctor  | doctor1 ... doctor6 | doctor123 |
| Patient | patient1 ... patient8 | patient123 |


## DBMS concepts
- Tables with PK, FK, UNIQUE, CHECK, ENUM, NOT NULL (3NF)
- Views: `dept_report`, `upcoming_appointments`, `billing_status`
- Function `get_bill_total`, procedures `generate_bill`, `patient_summary`
- Triggers: purani date/double booking rokna, zyada payment rokna, bill auto Paid
- Indexes: `indexes.sql`
- Joins, GROUP BY, subqueries, transactions (patient register)
