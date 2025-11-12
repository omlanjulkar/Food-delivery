import mongoose from "mongoose";
import 'dotenv/config';

export const connectDB = async () => {
    try {
        // Use DATABASE_KEY from .env file, or fallback to hardcoded connection string
        const mongoURI = process.env.DATABASE_KEY || 'mongodb+srv://omlanjulkar:om443404@cluster0.jy1i1gx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
        
        await mongoose.connect(mongoURI);
        console.log('✅ DB connected successfully');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);
        console.error('\n💡 Troubleshooting tips:');
        console.error('1. Check your MongoDB Atlas credentials');
        console.error('2. Verify your IP address is whitelisted in MongoDB Atlas');
        console.error('3. Check if your database user password is correct');
        console.error('4. Make sure DATABASE_KEY is set in your .env file');
        console.error('5. If password has special characters, URL encode them (e.g., @ becomes %40)');
        process.exit(1); // Exit the process if DB connection fails
    }
}