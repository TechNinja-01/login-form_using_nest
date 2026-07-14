import { diskStorage } from 'multer';
import { extname } from 'path';

export const multerOptions = {
  storage: diskStorage({
    destination: './uploads',

    filename: (req, file, cb) => {
      const filename =
        Date.now() + '-' + Math.round(Math.random() * 1e9);

      cb(null, filename + extname(file.originalname));
    },
  }),
};