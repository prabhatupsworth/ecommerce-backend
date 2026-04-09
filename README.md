# 🚀 E-commerce Backend

Simple backend built with Node.js, Express, PostgreSQL, and Drizzle ORM.

---

## ⚙️ Setup

```bash
pnpm install
```

Create `.env` file:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/ecommerce
JWT_SECRET=your_secret
```

---

## 🗄️ Database

```bash
pnpm db:generate
pnpm db:push
```

---

## ▶️ Run

```bash
pnpm dev
```

---

## 📡 API Base

```
http://localhost:5000/api
```

---

## 📁 Structure

```
src/
config/
db/
modules/
routes/
```

---

## 🛠️ Tech Stack

* Node.js
* Express
* PostgreSQL
* Drizzle ORM
