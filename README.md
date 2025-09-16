# Backend Service: Master / Users / Orders / Customers APIs  

A clean, production-ready backend service exposing two REST APIs built on a relational SQL database. Designed for strong data integrity, clean CRUD operations, and seamless integration with frontends and CI pipelines.  

---

## 📖 Project Overview  

This repository implements a backend service with **Master/Users** and **Orders/Customers** domains. It features robust validation, sensible defaults, and foreign key relationships to prevent inconsistent or orphaned records. The architecture is production-oriented, enabling reliable local testing and easy extension.  

---

## ✨ Key Features  

- **Master API** – Create and manage master records with required fields (name, project/company, position). Records default to **Active** status for predictable lifecycle management.  
- **Users API** – Manage users with required username, status control (Active/Inactive), and optional `customer_id` foreign key for linking to business entities.  
- **Orders/Customers API** – Manage orders with required names and default Active status, with `customer_id` foreign keys for referential consistency.  
- **Robust Validation** – Enforces required fields, Active defaults, and gracefully handles nullable foreign keys when business linkage is not available.  

---

## 🗄️ Data Model  

| Table          | Fields                                                                                     |
|----------------|--------------------------------------------------------------------------------------------|
| **Master**     | `id` (PK), `name`, `company`, `position`, `status` (defaults to Active)                      |
| **Users**      | `id` (PK), `username`, `status`, `customer_id` (FK, nullable)                                |
| **Orders**     | `id` (PK), `order_name`, `status`, `customer_id` (FK)                                        |

---

## 🔗 Example Endpoints  

- **POST `/api/master`** – Create a master record with `name/company/position`. Returns `id` and normalized fields with `status = active`.  
- **POST `/api/users`** – Create a user with `username`, `status`, and optional `customer_id`. Returns `userId`, normalized status, and success message.  
- **Base URL** – `https://localhost:3000/api/...` for straightforward manual testing and automation hooks.  

---

## 📜 Request/Response Contracts  

- **Strict JSON Requests** – Required fields enforced; incomplete payloads rejected to preserve data quality.  
- **Standardized Responses** – Keys like `userId/id`, `username`, `status`, `customer_id` ensure predictable client handling.  
- **Nullable Foreign Keys** – `customer_id` can be null; API still returns complete objects with clear messages for graceful degradation.  

---

## 🛡️ Reliability & Safety  

- SQL schema enforces primary and foreign keys, with domain defaults preventing “zombie” records.  
- Controlled inputs and clear validation reduce the risk of inconsistent data.  
- Endpoints provide informative error responses for missing fields or invalid states.  

---

## 🧑‍💻 Developer Experience  

- Quick start with Postman or cURL using provided sample payloads.  
- Predictable success messages and normalized status values simplify test assertions and API monitoring.  
- Minimal setup friction for local development with pre-configured localhost endpoints.  

---

## 🚀 Why This Project Stands Out  

- **Thoughtful Design** – Required fields, Active defaults, and foreign keys showcase real-world lifecycle and data integrity considerations.  
- **Clean Contracts** – Consistent JSON shapes and deterministic responses make integration straightforward for frontend and CI pipelines.  
- **Extensible Foundation** – The Master/Users/Orders/Customers structure is ready for role-based access control, soft deletes, auditing, and pagination without breaking existing clients.  

---

