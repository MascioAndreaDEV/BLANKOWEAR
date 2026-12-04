
import multer from 'multer'


//setup dello storage
const storage = multer.diskStorage({
    destination: './public/uploaded',
    filename: (req, file, cb) => {
        //rendere ogni upload unico per non incontrare errori
        const uniqueName = `${Date.now()}-${file.originalname}`
        cb(null, uniqueName);
    }
})

//definizione  middleare upload

const upload = multer({
    storage,
})

export default upload