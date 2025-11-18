# Task Management Web App

A full-stack task management application built with Node.js, Express, MySQL, and JavaScript. This application allows users to create, read, update, and delete tasks with descriptions and due dates.

## Features

Add tasks with name, description, and due date
View all tasks in a table format
Edit existing tasks
Delete tasks
Search tasks by name
Sort tasks by due date

## Tech Stack

**Backend:**
Node.js
Express.js
MySQL
CORS
dotenv

**Frontend:**
HTML5
CSS3
JavaScript

## Prerequisites

Before running this project, make sure you have the following installed on your computer:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MySQL](https://dev.mysql.com/downloads/) (v5.7 or higher)
- A web browser

## Database Setup

1. Install and start MySQL on your local computer

2. Create a new database called `web_app`:
```sql
CREATE DATABASE web_app;
```

3. Select the database:
```sql
USE web_app;
```

4. Create the `names` table:
```sql
CREATE TABLE names (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    due_date DATE
);
```

Alternatively, you can run the provided SQL setup file:
```bash
mysql -u root -p < database-setup.sql
```

## Installation

1. Clone this repository:
```bash
git clone <your-repository-url>
cd fullstack
```

2. Install server dependencies:
```bash
cd server
npm install
```

## Configuration

1. In the `server` directory, the `.env` file should contain:
```env
PORT=5000
USER=root
PASSWORD=your_mysql_password
DATABASE=web_app
DB_PORT=3306
HOST=localhost
```

2. **Important:** Update the `PASSWORD` field with your MySQL root password (or the password for the MySQL user you're using)

## Running the Application

```bash
cd server
```
```bash
node app.js
```

Or use nodemon for auto-restart during development:
```bash
npx nodemon app.js
```
You should see: `app is running`

The server will run on `http://localhost:5000`

Open a new terminal

```bash
cd client
```

Open `index.html` in your web browser:

## Usage

1. **Add a Task:** Enter a task name, description, and due date, then click "Add task"
2. **Edit a Task:** Click the "Edit" button next to any task, modify the fields, and click "Update"
3. **Delete a Task:** Click the "Delete" button next to any task
4. **Search Tasks:** Enter a task name in the search box and click "Search"
5. **Sort by Date:** Click "Load Sorted Tasks" to view tasks ordered by due date

