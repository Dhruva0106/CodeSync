import * as mongoose from 'mongoose';

export const connectToDatabase = async () => {
    const DB_URL = process.env.DB_URL || 'mongodb://localhost:27017';

    try{
        await mongoose.connect(DB_URL, {
            dbName: 'codesync',
            bufferCommands: true,
        });
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
    }
};