

// import { extname } from 'node:path';
import { existsSync, mkdirSync } from 'node:fs';
import { diskStorage } from 'multer';
// import { v4 as uuidv4 } from 'uuid';

const fieldToDirectoryMap: Record<string, string> = {
  coverVideo: 'public/videos',
  coverThumbnail: 'public/images',
  coverAvatar: 'public/images',
  coverImage: 'public/images',
  
  coverDocument: 'public/documents',
  link: 'public/documents',
  links: 'public/documents',
  coverTrack: 'public/tracks',
  coverSoftware: 'public/softwares',
};

export const customStorageConfig = diskStorage({
  destination: (req, file, cb) => {
    try {
      const folder = fieldToDirectoryMap[file.fieldname];
      if (!folder) {
        return cb(new Error(`Unsupported fieldname: ${file.fieldname}`), '');
      }

      if (!existsSync(folder)) {
        mkdirSync(folder, { recursive: true });
      }

      cb(null, folder);
    } catch (err) {
      cb(err as Error, '');
    }
  },

  filename: (req, file, cb) => {
    try {
      if (!file || !file.originalname) {
        return cb(new Error('No file uploaded or file is invalid'), '');
      }

      // const ext = extname(file.originalname).toLowerCase();
      // const uuidName = uuidv4();
      // cb(null, `${uuidName}${ext}`);
      const originalName = file.originalname
      .trim()
      .replace(/\s+/g, '_')            // thay khoảng trắng
      .replace(/[^\w.-]/g, '');         // loại ký tự đặc biệt nguy hiểm
      cb(null, originalName);
    } catch (error) {
      cb(error as Error, '');
    }
  },
});
