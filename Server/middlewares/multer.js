import multer from "multer";

const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5 MB max upload size
    },
});

export const singleUpload = upload.single("file");

export const profileUpload = upload.fields([
    { name: "file", maxCount: 1 },
    { name: "profilePhoto", maxCount: 1 },
]);
