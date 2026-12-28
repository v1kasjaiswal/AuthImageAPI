# <div align="center">**✨AUTH IMAGE API✨**
</div>

#### <div align="center">***- Simple JWT Authentication & Cloudinary Image Management REST API 🔐📸***
</div>

<div align="justify">

AuthImageAPI is a backend REST API built with Node.js and Express.js that provides user authentication, role-based access control (`User` & `Admin`), and cloud-based image management. It uses MongoDB with Mongoose for data persistence, JSON Web Tokens (JWT) and bcryptjs for secure authentication, Multer and Cloudinary for image uploads and storage, and Zod for environment variable validation.

</div>

---

### **// Features ⚡**

- **User Authentication**: Register, log in with JWT Bearer tokens (30-minute expiry), and change passwords securely with bcrypt password hashing.
- **Role-Based Access Control (RBAC)**: Separate access levels for `User` and `Admin` roles enforced via dedicated middleware.
- **Cloud Image Upload**: Admin users can upload images (up to 5 MB) through Multer to Cloudinary and store metadata in MongoDB.
- **Paginated & Sorted Image Feed**: Authenticated users can fetch uploaded images with `page`, `limit`, `sortBy`, and `sortOrder` query parameters.
- **Owner-Verified Image Deletion**: Only the Admin who uploaded an image can delete it from both Cloudinary and MongoDB.
- **Environment Validation**: Startup environment variables are validated with Zod (`env.js`).

---

### **// Project Architecture 🏗️**

- **`app.js`**: Entry point that configures Express middlewares, mounts all API routers, connects to MongoDB, and starts the server.
- **`env.js`**: Validates and loads required environment variables using Zod.
- **`config/`**: Contains password hashing utilities (`auth.hash.js`) and Cloudinary configuration (`image.cloud.js`).
- **`database/`**: Handles the MongoDB connection (`auth.db.js`).
- **`schemas/`**: Defines Mongoose schemas for users (`auth.schema.js`) and images (`image.schema.js`).
- **`models/`**: Connects to `AuthDB` and exposes database query functions (`auth.model.js`, `image.model.js`).
- **`middlewares/`**: Request guards and upload handlers for JWT verification (`auth.middleware.js`), Admin checks (`admin.middleware.js`), and Multer image parsing (`image.middleware.js`).
- **`helpers/`**: Wrapper functions for uploading and deleting images on Cloudinary (`image.helper.js`).
- **`controllers/`**: Business logic for authentication, user routes, and image operations.
- **`routes/`**: Express routers mapping endpoints under `/api/auth`, `/api/home`, `/api/admin`, and `/api/image`.

---

### **// Workflow 🔄**

1. **Startup**: `env.js` validates `.env` credentials -> `app.js` connects to MongoDB (`AuthDB`) -> Express server starts listening on `PORT` (default `3000`).
2. **Authentication**:
   - A user registers via `/api/auth/register` (password is hashed with 10 salt rounds).
   - The user logs in via `/api/auth/login` and receives a signed JWT `accessToken`.
   - Protected routes require the header: `Authorization: Bearer <accessToken>`.
3. **Image Upload & Management**:
   - An `Admin` sends an image (`multipart/form-data`, field name `image`) to `/api/image/upload`.
   - `authMiddleware` verifies the JWT, `adminMiddleware` checks `userRole === "Admin"`, and `imageMiddleware` validates the file type & size (max 5 MB) and saves it temporarily in `uploads/`.
   - The controller uploads the file to Cloudinary, saves `{ imageUrl, imageId, uploadedBy }` in MongoDB, and removes the temporary local file.
   - Any authenticated user can browse images via `/api/home/images`, while only the uploading Admin can remove an image via `/api/image/remove/:imageId`.

---

### **// API Endpoints 📡**

> **Base URL**: `http://localhost:3000` (or your configured `PORT`)

#### 1. Auth Routes (`/api/auth`)

| Method | Endpoint | Access | Request Body / Notes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/auth/` | Public | Welcome message |
| `POST` | `/api/auth/register` | Public | `{ userName, userEmail, userPassword, userRole? }` (`userPassword` min 8 chars, `userRole`: `"User"` or `"Admin"`) |
| `POST` | `/api/auth/login` | Public | `{ userEmail, userPassword }` -> returns JWT `accessToken` |
| `GET` | `/api/auth/get` | Admin Only | Fetches all registered users (excluding passwords) |
| `POST` | `/api/auth/changepassword` | Protected | `{ oldPassword, newPassword }` |

#### 2. User / Home Routes (`/api/home`)

| Method | Endpoint | Access | Query Params / Notes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/home/welcome` | Protected | Returns logged-in user's `userId`, `userEmail`, and `userRole` |
| `GET` | `/api/home/about` | Protected | Returns about route response |
| `GET` | `/api/home/images` | Protected | `?page=1&limit=2&sortBy=createdAt&sortOrder=desc` |

#### 3. Admin Routes (`/api/admin`)

| Method | Endpoint | Access | Notes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/welcome` | Admin Only | Verifies both JWT and `Admin` role |

#### 4. Image Routes (`/api/image`)

| Method | Endpoint | Access | Payload / Params |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/image/upload` | Admin Only | `form-data` key `image` (image file, max 5 MB) |
| `DELETE` | `/api/image/remove/:imageId` | Admin Only (Uploader) | `:imageId` (Cloudinary `public_id` stored in DB) |

---

### **// Libraries and Dependencies 🤖**

- **Express.js**: Fast, minimalist web framework for Node.js.
- **Mongoose**: MongoDB object modeling for schemas and queries.
- **JSON Web Token (jwt)**: Stateless token-based authentication.
- **bcryptjs**: Password hashing and verification.
- **Multer**: Middleware for handling `multipart/form-data` image uploads.
- **Cloudinary**: Cloud storage and management for uploaded images.
- **Zod**: TypeScript-first schema validation for environment variables.

---

### **// Installation & Setup 📲**

- **Prerequisites**: Node.js (v20.6+ recommended for `--env-file` & `--watch`), a MongoDB database URI, and a Cloudinary account.

1. Clone the repository:
   ```bash
   git clone https://github.com/v1kasjaiswal/AuthImageAPI.git
   cd AuthImageAPI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory using `.env.example` as a reference:
   ```env
   PORT=3000
   DATABASE_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

4. Start the server:
   ```bash
   # Development (watch mode)
   npm run dev

   # Production
   npm start
   ```
---

### **// License 📜**

This project is licensed under the MIT License - see the [LICENSE](/LICENSE) file for details.

---

### **// Acknowledgements 🤝**

- **[Cloudinary](https://cloudinary.com/)** for cloud image hosting and management.
- **[MongoDB](https://www.mongodb.com/)** for database storage.

---

### **// Learning Project & Support 💖**

This is a **learning project** built to understand and practice backend development concepts like JWT authentication, role-based access control, and cloud image management. If you find it helpful, please consider giving it a ⭐. Thanks! 🚀

---

<div align="center">
Made with 💖 by Vikas Jaiswal
</div>
