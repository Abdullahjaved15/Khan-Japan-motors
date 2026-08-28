import cloudinary from '../config/cloudinary.js';
import streamifier from 'streamifier';

const uploadToCloudinary = (fileBuffer, folder = 'khan_japan_motors', resourceType = 'auto') => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
        transformation: resourceType === 'image' ? [{ quality: 'auto:good' }, { fetch_format: 'auto' }] : []
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    streamifier.createReadStream(fileBuffer).pipe(uploadStream);
  });
};

// @desc    Upload multiple car images to Cloudinary
// @route   POST /api/upload/images
export const uploadImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No image files uploaded' });
    }

    const uploadPromises = req.files.map((file, idx) =>
      uploadToCloudinary(file.buffer, 'khan_japan_motors/cars', 'image').then(result => ({
        url: result.secure_url,
        public_id: result.public_id,
        isCover: idx === 0,
        sortOrder: idx
      }))
    );

    const uploadedImages = await Promise.all(uploadPromises);

    res.json({
      success: true,
      data: uploadedImages
    });
  } catch (error) {
    console.error('[Cloudinary Upload Error]', error);
    res.status(500).json({ success: false, message: 'Image upload failed: ' + error.message });
  }
};

// @desc    Upload vehicle documents (Auction Sheet / Inspection / Reg book)
// @route   POST /api/upload/document
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No document file uploaded' });
    }

    const { title, docType, isPublic } = req.body;

    const result = await uploadToCloudinary(req.file.buffer, 'khan_japan_motors/documents', 'auto');

    const documentData = {
      title: title || req.file.originalname,
      docType: docType || 'Auction Sheet',
      fileUrl: result.secure_url,
      public_id: result.public_id,
      isPublic: isPublic === 'true' || isPublic === true,
      uploadedAt: new Date()
    };

    res.json({
      success: true,
      data: documentData
    });
  } catch (error) {
    console.error('[Document Upload Error]', error);
    res.status(500).json({ success: false, message: 'Document upload failed: ' + error.message });
  }
};

// @desc    Delete media from Cloudinary
// @route   DELETE /api/upload/:public_id
export const deleteMedia = async (req, res) => {
  try {
    const { public_id } = req.params;
    await cloudinary.uploader.destroy(public_id);
    res.json({ success: true, message: 'Media removed from cloud storage' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
