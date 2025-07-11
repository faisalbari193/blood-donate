# 🩸 Blood Donation Web Application

A full-featured **MERN Stack** (MongoDB, Express, React, Node.js) based blood donation platform that connects **donors**, **recipients**, **volunteers**, and **admins** to make blood donation easier, secure, and efficient.

---

## 🌐 Live Demo

🚀 [Visit Live Website](https://your-deployed-site.com)

---



| Dashboard                                 | Search Donor                        | Blog                            |
| ----------------------------------------- | ----------------------------------- | ------------------------------- |
| ![Dashboard](./screenshots/dashboard.png) | ![Search](./screenshots/search.png) | ![Blog](./screenshots/blog.png) |

---

## 🔥 Features

### ✅ Public Pages

- 🔍 **Search Donors** by Blood Group, District, Upazila
- 📄 **Blog Page** to read health tips and stories
- 📝 **Blood Donation Requests** list
- 🩸 **Register as Donor** with detailed profile

### ✅ Authentication

- 🔐 Firebase Authentication (Email/Password)
- 🔏 Protected Routes (Dashboard, Create Request, etc.)
- 🖼️ Upload Avatar using ImageBB

### ✅ Donor Dashboard

- 🆕 Create Donation Request
- 📋 View & Manage Own Donation Requests
- ✅ Update status: `inprogress`, `done`, `canceled`
- 💰 Donate to the Website via Stripe

### ✅ Volunteer / Admin Dashboard

- 👥 Manage Users (Make Volunteer/Admin, Block/Unblock)
- 🩸 Manage All Donation Requests
- ✍️ Content Management System (Blog Create, Publish/Unpublish)
- 📊 Dashboard Stats: Total Users, Requests, Funds

### ✅ Additional Features

- 💳 Stripe Integration for funding
- 🌍 Responsive UI (Mobile, Tablet, Desktop)
- 🧑‍💻 Built with Tailwind CSS + DaisyUI
- ⚡ React Query for data fetching and cache
- 🔒 Axios + Secure Endpoints

---

## 🛠️ Technologies Used

| Category       | Stack                                      |
| -------------- | ------------------------------------------ |
| Frontend       | React, React Router, Tailwind CSS, DaisyUI |
| Backend        | Node.js, Express.js                        |
| Database       | MongoDB (Native Driver)                    |
| Authentication | Firebase                                   |
| Payment        | Stripe                                     |
| Image Upload   | ImageBB API                                |
| Editor         | Jodit Rich Text Editor                     |
| Query Handling | React  Query + Axios                        |

---

## ⚙️ Setup Instructions

### ✅ Prerequisites

- Node.js (v18+)
- MongoDB Atlas Account
- Firebase Project
- Stripe Account
- ImageBB Account

---



```bash
git clone https://github.com/your-username/blood-donation-app.git
cd blood-donation-app/client
npm install
npm run dev
```
