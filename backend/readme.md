## 1️⃣ Auth System (Backend + Frontend)
- Backend

- ✔ User model (username, email, password)

- ✔ Signup route → hash password with bcrypt

- ✔ Login route → verify password + return JWT

- ✔ Auth middleware → verify JWT in Authorization header

- ✔ Error handling middleware (to catch and format API errors)

✖

- Frontend

 Signup form (Zod validation)

 Login form (Zod validation)

 Store JWT in localStorage

 Axios interceptor to attach token to requests

 ProtectedRoute component for React Router

## 2️⃣ Book Entity CRUD
Backend

- ✔ Create book (only logged-in user can create)

- ✔ Read books (with pagination, sorting, search)

- ✔ Update book (only owner can update)

- ✔ Delete book (only owner can delete)

- ✔ Populate createdBy when fetching books

- Frontend

 Paginated Book List table

 Create Book form (Zod validation)

 Edit Book form (load existing data)

 Delete Book button with confirmation

## 3️⃣ Pagination, Sorting, Search
- Backend

- ✔ Implement .skip() + .limit()

- ✔ Search in title & author

- ✔ Sorting by price/title/created date

- Frontend

 UI controls for page navigation

 Search input

 Sorting dropdown

 ## 4️⃣ React Router Lazy Loading
 Split routes with React.lazy

 Wrap with <Suspense fallback={<Spinner />}>

 Prefetch important pages for smoother navigation

## 5️⃣ Form Validation (Zod)
 Signup form schema

 Login form schema

 Book form schema (title, author, price validations)

## 6️⃣ Extra
 Context API for auth state

 Custom hook for paginated fetch

 React Query (optional, for caching & refetching)

 Deployment (Vercel for frontend, Render for backend)