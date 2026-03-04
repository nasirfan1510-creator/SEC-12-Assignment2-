- SEC-12-Assignment2-
# Installation Guide

## Prerequisites
- Node.js installed
- MySQL installed and running

## Step 1: Clone the Project
git clone <your-repository-url>
cd taskmaster-pro

## Step 2: Install Dependencies
npm install

## Step 3: Create Environment File

Create a `.env` file in the root directory and add:

PORT=3000
DB_NAME=taskmaster
DB_USER=root
DB_PASSWORD=yourpassword
DB_HOST=localhost

## Step 4: Start the Server


Development mode:
npx nodemon server.js

Or production:
node server.js

Server runs at:
http://localhost:3000
Run the following SQL command:

CREATE DATABASE taskmaster;

## Step 3: Automatic Table Creation

No manual table creation is required.

When the server starts, Sequelize automatically creates:

- Users table
- Tasks table

## Database Structure

### Users Table
- id
- name
- email 
- createdAt
- updatedAt

### Tasks Table
- id
- title 
- status (ENUM: 'pending', 'completed')
- userId 
- createdAt
- updatedAt

## Relationship

- One User has many Tasks
- One Task belongs to one User
- On user deletion, related tasks are automatically deleted (CASCADE)


# Database Setup Instructions

## Step 1: Open MySQL

Login to MySQL using your local credentials.

## Step 2: Create Database

Run the following SQL command:

CREATE DATABASE taskmaster;

## Step 3: Automatic Table Creation

No manual table creation is required.

When the server starts, Sequelize automatically creates:

- Users table
- Tasks table

## Database Structure

### Users Table
- id (Primary Key)
- name (String)
- email (Unique String)
- createdAt
- updatedAt

### Tasks Table
- id (Primary Key)
- title (String)
- status (ENUM: 'pending', 'completed')
- userId (Foreign Key)
- createdAt
- updatedAt

## Relationship

- One User has many Tasks
- One Task belongs to one User
- On user deletion, related tasks are automatically deleted (CASCADE)
