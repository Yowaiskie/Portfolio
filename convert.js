import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const dir = './assets/images';

fs.readdir(dir, (err, files) => {
    if (err) throw err;
    files.forEach(file => {
        if (file.endsWith('.jpg') || file.endsWith('.png')) {
            const ext = path.extname(file);
            const basename = path.basename(file, ext);
            sharp(path.join(dir, file))
                .webp({ quality: 80 })
                .toFile(path.join(dir, `${basename}.webp`))
                .then(() => console.log(`Converted ${file} to webp`))
                .catch(err => console.error(err));
        }
    });
});
