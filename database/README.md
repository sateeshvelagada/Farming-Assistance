# Farming Assistance Platform — Local Database Setup

This directory contains the database setup files for running the application with **YOUR LOCAL DATABASE**.

## Database Setup Instructions (When Backend Development Starts)

1. **Install Local Database Engine**
   Ensure PostgreSQL or MySQL is running on your local machine.

2. **Create Local Database**
   ```sql
   CREATE DATABASE farming_assistance_db;
   ```

3. **Execute Schema SQL Script**
   ```bash
   # For PostgreSQL:
   psql -U postgres -d farming_assistance_db -f database/schema.sql

   # For MySQL:
   mysql -u root -p farming_assistance_db < database/schema.sql
   ```

4. **Environment Credentials Setup**
   Configure your local credentials in `.env`:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_local_password
   DB_NAME=farming_assistance_db
   ```
