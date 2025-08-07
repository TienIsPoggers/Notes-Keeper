import mongoose from "mongoose";

export const validateObjectId = (req,res,next) => {
    // 1. Nếu ID không hợp lệ
    if(!mongoose.Types.ObjectId.isValid(req.params.id)) { 
        return res.status(400).json({ message:`Invalid ID Format (${req.params[param]}) ` })
    }

    // 2. Chạy function sau middleWare
    next();
}