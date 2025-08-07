import { isValidNoteInput } from "../utils/utils.js";

export const validateNoteInput = (req,res,next) => {
    const { title,content } = req.body;

    // 1. Kiểm tra xem mọi input có hợp lệ không
    if(!isValidNoteInput(title,content)) {
        return res.status(400).json({ message: `Title and content are required` })
    }

    // 2. Chạy function sau middleware
    next();
}