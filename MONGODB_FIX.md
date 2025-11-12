# MongoDB Connection Error - Fix Guide

## 🔴 Error: "bad auth : authentication failed"

This error means MongoDB Atlas cannot authenticate your credentials. Here's how to fix it:

## ✅ Solution 1: Update Your MongoDB Atlas Credentials

### Step 1: Get Your Correct Connection String

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Sign in to your account
3. Click on your cluster
4. Click **"Connect"** button
5. Choose **"Connect your application"**
6. Copy the connection string (it looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/...`)

### Step 2: Update Your .env File

1. Open `backend/.env` file
2. Add or update the `DATABASE_KEY`:

```env
JWT_SECRET="random#secret"
DATABASE_KEY="mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
STRIPE_SECRET_KEY="<your-stripe-secret-key>"
GEMINI_API="your-gemini-api-key"
```

**Important:** 
- Replace `YOUR_USERNAME` with your MongoDB Atlas username
- Replace `YOUR_PASSWORD` with your MongoDB Atlas password
- If your password has special characters, you need to URL encode them:
  - `@` becomes `%40`
  - `#` becomes `%23`
  - `$` becomes `%24`
  - `%` becomes `%25`
  - `&` becomes `%26`
  - `/` becomes `%2F`
  - `?` becomes `%3F`
  - `=` becomes `%3D`

### Step 3: Restart Your Server

```bash
cd backend
npm run server
```

---

## ✅ Solution 2: Whitelist Your IP Address

If your credentials are correct but you still get the error:

1. Go to MongoDB Atlas Dashboard
2. Click **"Network Access"** in the left sidebar
3. Click **"Add IP Address"**
4. Click **"Add Current IP Address"** (or add `0.0.0.0/0` to allow all IPs - **less secure**)
5. Wait a few minutes for changes to propagate
6. Try connecting again

---

## ✅ Solution 3: Reset Database User Password

If you forgot your password or it's not working:

1. Go to MongoDB Atlas Dashboard
2. Click **"Database Access"** in the left sidebar
3. Find your database user
4. Click **"Edit"** or **"..."** → **"Edit User"**
5. Click **"Edit Password"**
6. Enter a new password (remember it!)
7. Click **"Update User"**
8. Update your `.env` file with the new password (URL encode if needed)
9. Restart your server

---

## ✅ Solution 4: Create a New Database User

If you don't have a database user or want to create a new one:

1. Go to MongoDB Atlas Dashboard
2. Click **"Database Access"** in the left sidebar
3. Click **"Add New Database User"**
4. Choose **"Password"** authentication
5. Enter a username and strong password
6. Set user privileges to **"Atlas admin"** or **"Read and write to any database"**
7. Click **"Add User"**
8. Update your `.env` file with the new credentials
9. Restart your server

---

## 🔍 Quick Test

To test if your connection string works, you can use this format in your `.env`:

```env
DATABASE_KEY="mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/database_name?retryWrites=true&w=majority"
```

Make sure to:
- Replace `username` with your actual username
- Replace `password` with your actual password (URL encoded if needed)
- Replace `cluster0.xxxxx.mongodb.net` with your cluster address
- Replace `database_name` with your database name (optional, can be left out)

---

## 🛠️ Common Issues

### Issue: Password has special characters
**Solution:** URL encode the password in the connection string

Example:
- Password: `P@ssw0rd#123`
- URL encoded: `P%40ssw0rd%23123`

### Issue: Connection string has wrong format
**Solution:** Make sure it starts with `mongodb+srv://` and includes all parameters

### Issue: Database name not specified
**Solution:** Add database name after the cluster URL: `...mongodb.net/database_name?...`

---

## 📝 Example .env File

```env
JWT_SECRET="random#secret"
DATABASE_KEY="mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/fooddelivery?retryWrites=true&w=majority&appName=Cluster0"
STRIPE_SECRET_KEY="sk_test_your_stripe_key"
GEMINI_API="your_gemini_api_key"
```

---

## ✅ After Fixing

Once you've updated your `.env` file:

1. **Save the `.env` file**
2. **Restart your backend server:**
   ```bash
   cd backend
   npm run server
   ```
3. You should see: `✅ DB connected successfully`

If you still get errors, check the console output for specific error messages.

---

## 🆘 Still Having Issues?

1. Check MongoDB Atlas status page
2. Verify your cluster is running (not paused)
3. Check if you have billing issues (free tier might have limits)
4. Try creating a new cluster and new database user
5. Check MongoDB Atlas logs for more details

---

**The code has been updated to use environment variables, so make sure your `.env` file has the correct `DATABASE_KEY`!**

