# Blogging Platform API

Sample solution for the [blogging platform api](https://roadmap.sh/projects/blogging-platform-api) challenge from [roadmap.sh](https://roadmap.sh/).

## Features

- Create, read, update, and delete blog posts
- MongoDB database integration via Mongoose
- RESTful API built with Express

## Setup

1. **Clone the repository**
2. **Install dependencies**
   ```sh
   npm install
   ```
3. **Configure environment**
   - Create a `.env` file with your MongoDB URI:
     ```
     MONGODB_URI=your_mongodb_connection_string
     ```
4. **Start the server**
   ```sh
   node app.js
   ```

## API Endpoints

| Method | Endpoint      | Description                |
|--------|--------------|----------------------------|
| POST   | `/`          | Create a new blog post     |
| GET    | `/`          | Get all blog posts         |
| GET    | `/:id`       | Get a blog post by ID      |
| PUT    | `/:id`       | Update a blog post by ID   |
| DELETE | `/:id`       | Delete a blog post by ID   |

### Example Blog Post Schema

```json
{
  "title": "My First Post",
  "content": "Hello World!",
  "category": "General",
  "tags": ["welcome", "intro"]
}
```

## License

ISC

