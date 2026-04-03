# Backend API

A Node.js backend with MongoDB for profile management.

## Setup

1. Install dependencies:

   ```
   npm install
   ```

2. Create a `.env` file with your database connection:

   ```
   PORT=3000
   DB_CONNECTION_SECRET=your_mongodb_connection_string
   ```

3. Start the server:

   ```
   npm start
   ```

   Or for development:

   ```
   npm run dev
   ```

## API Endpoints

### Get All Profiles

- **GET** `/api/profiles`
- Returns all profiles in the database.

### Get Profile by ID

- **GET** `/api/profiles/:id`
- Returns a single profile by its ID.

## Testing

Run tests with:

```
npm test
```

## Project Structure

- `config/database.js` - Database connection
- `models/Profile.js` - Profile model
- `controllers/profileController.js` - Business logic
- `routes/profile.js` - API routes
- `middlewares/` - Error handling and validation middlewares
- `tests/` - Unit tests
