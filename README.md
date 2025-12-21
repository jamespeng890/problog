# Enterprise CMS - A Modern, Extensible CMS

This project is a full-featured, enterprise-grade Content Management System (CMS) built with a modern Node.js and TypeScript backend, and a beautiful, fast React-based admin panel. It is designed to be highly extensible, following architectural principles inspired by WordPress, such as a robust hook system and separation of the core system from user content.

## Features

- **Decoupled Architecture:** Core logic is separated from user-generated themes and plugins.
- **Extensible Hooks System:** Add or modify functionality with `add_action` and `add_filter` calls, just like WordPress.
- **Server-Side Rendered (SSR) Themes:** The public-facing site is rendered on the server for optimal performance and SEO.
- **Modern Admin Panel:** A sleek, fast, and powerful single-page application for administration, built with React and Vite.
- **API-Driven:** All content is manageable via a secure REST API.
- **TypeScript First:** A strongly-typed codebase for better maintainability and developer experience.

## Getting Started

Follow these instructions to get the CMS up and running on your local machine.

### Prerequisites

- **Node.js** (v18 or newer)
- **NPM**
- **MySQL** (or a compatible MariaDB)

### 1. Initial Setup

First, clone the repository and install the dependencies for the main server.

```bash
# Navigate to your development directory
cd path/to/your/projects

# Clone the repository (if you haven't already)
# git clone ...

# Install backend dependencies
npm install
```

### 2. Database Configuration

You need to create a database for the CMS and configure the connection.

1.  **Create a `.env` file** in the root of the project by copying the example file:
    ```bash
    cp .env.example .env
    ```
2.  **Edit the `.env` file** with your MySQL database credentials:
    ```
    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_USER=your_db_user
    DB_PASS=your_strong_password
    DB_NAME=enterprise_cms
    ```
3.  **Initialize the database schema.** Run the following command to create the necessary tables:
    ```bash
    npm run db:init
    ```

### 3. Create Your Admin Account

To use the admin panel, you first need to create a user account.

Use a tool like `curl` or an API client like Postman to send a `POST` request to the registration endpoint.

- **URL:** `http://localhost:8080/api/auth/register`
- **Method:** `POST`
- **Body (JSON):**
  ```json
  {
      "username": "admin",
      "email": "admin@example.com",
      "displayName": "Administrator",
      "password": "a-very-secure-password"
  }
  ```

### 4. Run the Application

The CMS runs as two separate processes in development: the backend server and the frontend admin panel.

1.  **Run the Backend Server:**
    Open a terminal in the project root and run:
    ```bash
    npm run dev
    ```
    This will start the Node.js server on `http://localhost:8080`.

2.  **Run the Admin Panel UI:**
    Open a *second* terminal, navigate to the admin UI directory, install its dependencies, and run its dev server:
    ```bash
    cd src/admin/ui
    npm install
    npm run dev
    ```
    This will start the React development server, typically on `http://localhost:3000`.

### 5. Log In and Explore

- **Public Site:** Your server-rendered theme can be viewed at `http://localhost:8080/`.
- **Admin Panel:** Access the admin login page at `http://localhost:3000/`.

Log in with the credentials you created in step 3 and start exploring the dashboard!

## License

This project is open source and licensed under the [MIT License](LICENSE).
