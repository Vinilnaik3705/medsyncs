import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
	if (!file?.mimetype?.startsWith('image/')) {
		return cb(new Error('Only image uploads are allowed'));
	}
	cb(null, true);
};

// THERE ARE TEO TYPES OF UPLOADS ,DISK IS TO STORE PERMANENTLY , THE MEMORY STORAGE IS INETRMEDIATE
// in my case i used memory storage and then uploaded to cloudinary

// 1. Disk Storage (dest or diskStorage())
// const storage = multer.diskStorage({
//     destination: function(req, file, cb) {
//         cb(null, "uploads/");
//     },
//     filename: function(req, file, cb) {
//         cb(null, Date.now() + "-" + file.originalname);
//     }
// });
// const upload = multer({ storage });

// 2. Memory Storage
// const storage = multer.memoryStorage();

// const upload = multer({ storage });

// Here, nothing is saved to disk.

// The uploaded file is stored in RAM (memory)

export const upload = multer({
	storage,
	fileFilter,
	limits: {
		// Keep request payload under common serverless limits.
		fileSize: 4 * 1024 * 1024,
	},
});