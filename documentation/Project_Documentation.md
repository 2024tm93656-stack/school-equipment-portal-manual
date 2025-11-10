🏫 Title

School Equipment Lending Portal

🧩 Problem Statement

Schools often lend items like sports kits, lab equipment, or instruments. The manual process leads to errors and tracking issues.
This web-based system manages borrowing requests, approvals, and returns efficiently.

⚙️ Architecture Overview
Frontend (React + Vite)
   |
   |--> communicates via REST API
   |
Backend (Node.js + Express + MongoDB)
   |
   |--> Handles authentication, CRUD for equipment, loan requests
   |
Database (MongoDB Atlas)

🧱 Database Schema

User

Field	Type	Description
_id	ObjectId	Unique user ID
name	String	User name
email	String	Login email
password	String	Hashed password
role	String	'student', 'staff', or 'admin'

Equipment

Field	Type	Description
name	String	Equipment name
category	String	e.g., Sports, Lab
condition	String	Good, Needs repair
totalQty	Number	Total quantity
availableQty	Number	Available quantity

Loan

Field	Type	Description
userId	ObjectId	Linked to User
equipmentId	ObjectId	Linked to Equipment
quantity	Number	Number borrowed
status	String	pending / approved / rejected / returned
dateBorrowed	Date	When borrowed
dateReturned	Date	When returned
🧮 API Endpoints
Method	Endpoint	Description	Role
POST	/api/auth/register	Register user	Public
POST	/api/auth/login	Login user	Public
GET	/api/equipment	List all equipment	All
POST	/api/equipment	Add new item	Admin
PUT	/api/equipment/:id	Edit equipment	Admin
DELETE	/api/equipment/:id	Delete equipment	Admin
POST	/api/loans	Create loan request	Student
GET	/api/loans	View all loans	Admin
PUT	/api/loans/:id/approve	Approve request	Admin
PUT	/api/loans/:id/reject	Reject request	Admin
PUT	/api/loans/:id/return	Mark returned	Admin
🖼️ Component Hierarchy (Frontend)
App.jsx
 ├── components/
 │   ├── EquipmentList.jsx
 │   └── RequestForm.jsx
 └── pages/
     └── AdminPanel.jsx

🧩 Assumptions

Token-based authentication simulated (no JWT expiry handling).

Simple MongoDB Atlas cluster used.

Only admin can modify equipment.

Student & staff share similar functionality for requests.

🎨 UI/UX Wireframe (describe in text if no image)

Login Page: Email, password form.

Student Dashboard: Equipment list + request form.

Admin Dashboard: Approve/reject/return int