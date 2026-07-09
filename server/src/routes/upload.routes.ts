import { Router } from 'express';
import multer from 'multer';
import { uploadCsv } from '../controllers/UploadController';
import fs from 'fs';

const router = Router();

// Ensure uploads directory exists
const uploadDir = 'uploads/';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const upload = multer({ dest: uploadDir });

router.post('/upload', upload.single('file'), uploadCsv);

export default router;
