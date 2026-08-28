import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'f6dgdlli',
  api_key: process.env.CLOUDINARY_API_KEY || '996511579651126',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'IxSAs0rsZASt5hMSdQ50KEWgXPI'
});

export default cloudinary;
