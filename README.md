# Register & Login App (Node + MySQL)

Full-stack Register/Login app using:
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: MySQL (Aiven) with SSL

## Setup

1) Install dependencies:

```bash
npm install
```

2) Create a `.env` file in the project root:

```env
DATABASE_URL="mysql://avnadmin:YOUR_PASSWORD_HERE@mysql-3bb3dac1-kirankumarnayak2004-afe8.i.aivencloud.com:17630/defaultdb?ssl-mode=REQUIRED"
```

You can copy `.env.example` to `.env` and replace `YOUR_PASSWORD_HERE` with your real password.

3) Run the server:

```bash
node server.js
```

Server runs on port **5000**.

## Pages

- Register: `http://localhost:5000/register`
- Login: `http://localhost:5000/login`

## Notes

- On server start, the `users` table is created automatically using `CREATE TABLE IF NOT EXISTS`.
- Passwords are stored hashed using `bcrypt`.
- Login success redirects to: `https://netflix-clone-ochre-tau.vercel.app/`

