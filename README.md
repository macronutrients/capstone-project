# Capstone Project

## Habit-Tracking Web Application Overview

![Habit Tracker Preview](./app-preview.webp)

Developing healthy habits is an important part of maintaining well-being and improving quality of life at any age. A single healthy choice, such as eating one avocado, is only a small step toward better health. Meaningful change comes from repeating actions over a period of time. However, people often lose motivation when progress appears slow and actions become repetitive, especially when leisure activities seem more enjoyable. In such cases, they may struggle to stay consistent with their healthy habits.

Our web application is designed to encourage users to keep up with their habits and not just do them once. The purpose is to motivate users by giving them the exciting opportunity to collect virtual pets as a reward for completing their habits. The main features are the ability to add, edit, and delete habits, earn stars for completing them, and use these stars to unlock pets. There is a pet shop where users can spend their stars on any pet of their choosing. They can then select a pet to display on their Home page as a reminder of the progress they have made. That pet will be there to cheer them on as they continue making progress with their goals. Along with collecting pets, users can track their progress over time through a monthly completion calendar. Completed habits reset every day, but users can still view their completion history on the calendar.

To further encourage consistency, our application includes streaks, which increase by one when users complete at least one habit each day, and daily inspirational quotes so users can start their day with a positive mindset.

## Technology Stack

Languages
- JavaScript, TypeScript, HTML, CSS

Frontend
- React for creating the interactive user interface
- Vite for running the application locally
- React Router for navigation between pages

UI and Animation Libraries
- Material UI (MUI) for pop-up notifications
- Lucide React for button icons
- Motion for habit card animations
- Canvas Confetti for the login celebration effect

Backend
- Node.js for running the backend
- Express.js for defining API endpoints and handling requests
- Prisma ORM for database operations
- JWT for user authentication
- CORS for communication between the frontend and backend
- dotenv for loading environment variables

External APIs
- Infyicon for icons on habit cards
- API Ninjas for inspirational quotes

Database
- PostgreSQL (Prisma Postgres)

We use multiple versions of Prisma in this project:
- Prisma 6.19 - Used to handle pet and reward routes during development
- Prisma 7.10.1 - Used for the PostgreSQL adapter and to generate Prisma Client
- Prisma 8.0.0-rc.17 - Used for authentication and habit routes because they did not work in older versions
- Prisma 8.0.0-rc.22 - Used for database migrations

## Project Structure

```text
capstone-project/
├── backend/             # Server-side logic
│   ├── dailyHabits/     # Daily reset and completion history
│   ├── icons/           # Habit icon search
│   ├── middleware/      # Middleware
│   ├── migrations/      # Prisma 8 database migrations
│   ├── prisma/          # Prisma schema, migrations, and seed script for pets
│   ├── routes/          # API routes
│   ├── src/prisma/      # Prisma 8 database client and contract
│   └── server.js        # Backend server
├── frontend/            # React application
│   ├── public/          # Pet images and browser tab icon
│   ├── src/
│   │   ├── assets/      # Backgrounds and decorative images
│   │   ├── components/  # Custom React components
│   │   ├── pages/       # Application pages
│   │   └── App.jsx      # Application routing
│   └── vite.config.js   # Vite configuration
└── README.md            # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (tested with version 22.20.0) and npm
- Git
- PostgreSQL 15 or newer (Prisma Postgres recommended)
- API key from API Ninjas (for inspirational quotes)
- Modern web browser

### Installation
Clone the repository and navigate to the project folder:
```bash
git clone https://github.com/macronutrients/capstone-project.git
cd capstone-project
```
Run the following command in both the frontend and backend folders to install the required dependencies:
```bash
npm install
```

### Environment Variables
Create a `.env` file in the backend folder and add the following:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
jsonWebToken_SECRET="your_long_private_jwt_secret"
API_NINJAS_KEY="your_api_key"
```
Replace the placeholders with your own values. You can create a PostgreSQL database at https://console.prisma.io/ and obtain an API key at https://api-ninjas.com/.

Then, run the following commands in the backend folder to initialize a new database, generate the Prisma Client, and add the pets to the database:

```bash
npx prisma@8.0.0-rc.22 db migrate
npx prisma7 generate
npx prisma7 db execute --file prisma/seed.sql
```

### Running the Application
Start the backend and frontend in separate terminals.

In both the backend and frontend folders, run:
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
