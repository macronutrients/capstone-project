# capstone-project
Habit-tracking-web-app

This web application is designed to encourage users to keep up with their habits and not just do them once. The purpose is to excite people with the idea that they can complete their habits and be able to collect virtual pets as a reward. The main features are the ability to add, edit, and delete habits, get stars for completing habits, and use these stars to unlock pets. There is a pet shop where users can spend their stars on any pet of their choosing. That pet will be there to cheer them on as they continue making progress with their habits. The application also includes a monthly completion tracker in the form of a calendar, allowing users to view their habit completion history and track their progress over time.

## Technology Stack
- Languages: JavaScript, TypeScript, HTML, CSS
- Frontend: React, Vite, React Router
- UI and Animation Libraries: Material UI (MUI), Lucide React, Motion, Canvas Confetti
- Backend: Node.js, Express.js, Prisma ORM, JWT, CORS, dotenv
- Database: PostgreSQL (Prisma Postgres)
- External APIs: Infyicon (icons), API Ninjas (quotes)

We use multiple different versions of prisma in this project, 
we use
prisma 6.19.3- this client is what is responsible for allowing the functions along with the adapter that allows us to generate the prisma client.
Prisma 7.- 
Prisma 8.- this is meant to be used for auth and habit routes because they didn't work in the older versions

## Getting Started

### Prerequisites
- Node.js and npm
- PostgreSQL 15 or newer
- API key from API Ninjas (for inspirational quotes)

### Installation
Clone the repository:
```bash
git clone https://github.com/macronutrients/capstone-project.git
```
Run the following command in both the frontend and backend folders to install the required dependencies:
```bash
npm install
```

### Environment Variables
Create a `.env` file in the backend folder and add the following:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
JWT_SECRET="your_long_private_jwt_secret"
API_NINJAS_KEY="your_api_key"
```
Replace the placeholders with your own values. You can create a PostgreSQL database at https://console.prisma.io/ and obtain an API key at https://api-ninjas.com/.

### Running the Application
Start the backend and frontend in separate terminals.
In the backend folder:
```bash
node server.js
```
In the frontend folder:
```bash
npm run dev
```
Copy the URL from the frontend terminal and open it in your browser.

## How to Use
1. Register an account and log in.
2. Add habits that you want to track daily.
3. Complete habits to earn stars.
4. View habit details, add notes, and track completion history using the monthly calendar.
5. Spend earned stars in the pet shop to unlock pets.
6. Select a pet from your collection to display on the Home page.
