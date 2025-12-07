import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function uploadToCloudinary(buffer: Buffer<ArrayBufferLike>, filePath: string) {
  return new Promise<{ url: string; fileName: string }>((resolve, reject) => {
    cloudinary.uploader.upload(
      filePath,
      { folder: 'listing-attachments' },
      (error, result) => {
        if (error) return reject(error)
        if (!result)
          return reject(new Error('No result returned from Cloudinary'))
        resolve({ url: result.secure_url, fileName: result.original_filename })
      },
    )
  })
}
