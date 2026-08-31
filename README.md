# 🌾 Kisan Procurement System

A digital procurement platform that gives farmers clear, real-time visibility into procurement schedules, slot booking, and payment status — and gives administrators the tools to manage procurement centres efficiently.

Built for **Smart India Hackathon (SIH)**.

---

## Problem Statement

Farmers often face long waiting times at procurement centres, lack of information regarding procurement schedules, and uncertainty about the status of their submissions and payments. This creates frustration, wasted travel, and distrust in the procurement process.

**Kisan Procurement System** solves this by giving farmers a single place to check schedules, book slots in advance, and track their crop and payment status — while giving admins a dashboard to manage centres, verify submissions, and keep schedules up to date.

---

## Key Features

### For Farmers
- View procurement schedules for nearby mandis/centres
- Book a procurement slot in advance to avoid long waits
- Track submission status (pending / verified / procured)
- Track payment status in real time
- Available in English and Hindi

### For Admins
- Manage and update procurement centres and schedules
- Verify farmer submissions
- Track daily procurement volume across centres
- Manage payment disbursal status

---

## Tech Stack

> Replace this section with your actual stack once finalized. Below is a common setup for a project like this — edit as needed.

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Styling | CSS / Tailwind |
| Backend | Node.js + Express.js |
| Database | MongoDB |
| Authentication | JWT |
| Deployment | *(e.g. Vercel / Render / AWS)* |

---

## Project Structure

```
kisan-procurement-system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   └── openingPage.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Backend API
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── server.js
│   └── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local instance or MongoDB Atlas)

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/SUM204IT/kisan-procurement-system.git
   cd kisan-procurement-system
   ```

2. Install frontend dependencies
   ```bash
   cd client
   npm install
   ```

3. Install backend dependencies
   ```bash
   cd ../server
   npm install
   ```

4. Set up environment variables

   Create a `.env` file inside `server/` based on `.env.example`:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

5. Run the backend
   ```bash
   cd server
   npm start
   ```

6. Run the frontend
   ```bash
   cd client
   npm start
   ```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Screenshots

> Add screenshots or a short demo GIF of the opening page, farmer dashboard, and admin dashboard here.

---

## Roadmap

- [ ] Farmer dashboard (schedule + slot booking)
- [ ] Admin dashboard (centre + submission management)
- [ ] SMS/notification alerts for slot reminders
- [ ] Multi-language support beyond English/Hindi
- [ ] Analytics dashboard for procurement trends

---

## Team

> Add your team name and members here.

| Name | Role |
|---|---|
| | |

---

## License

This project was built for Smart India Hackathon and is open for educational and non-commercial use unless otherwise specified.
