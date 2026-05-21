# Relvise

A financial and consulting web application built with React + Node.js + SQLite.

## Tech Stack

**Frontend** — React 18, Vite, React Router v6
**Backend** — Node.js, Express, SQLite
**Styling** — CSS (BEM methodology)

## Features

- 4 pages: Home, Products, Pricing, Contact
- Full CRUD for Products and Pricing Plans (via REST API)
- Contact form with server-side storage
- Client-side form validation with real-time error messages
- Text search with highlight across any page
- Modal popup with form
- Sticky header on scroll
- Responsive burger menu

## REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List all products |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |
| GET | `/api/pricing` | List all plans |
| POST | `/api/pricing` | Create a plan |
| PUT | `/api/pricing/:id` | Update a plan |
| DELETE | `/api/pricing/:id` | Delete a plan |
| POST | `/api/messages` | Submit a contact message |
| GET | `/api/messages` | List all messages |

## Project Structure

```
Relvise/
├── client/                 # React frontend (Vite)
│   ├── public/source/      # Static assets (CSS, images)
│   └── src/
│       ├── components/     # Header, Footer, Modal, SearchWidget
│       ├── hooks/          # useFormValidation
│       └── pages/          # Home, Product, Pricing, Contact
├── server/                 # Express backend
│   ├── db/                 # SQLite database + seed data
│   └── routes/             # products, pricing, messages
└── package.json            # Root scripts
```

## Getting Started

Install dependencies for all parts:

```bash
npm install
cd client && npm install
cd ../server && npm install
```

Run both servers simultaneously:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:5000
