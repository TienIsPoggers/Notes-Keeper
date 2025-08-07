import mongoose from "mongoose";
import Note from '../modal/notes.js'
export const apiGetAllNotes = async (req,res) => {
    try {
        
        // 1. Lấy về tất cả note,trả về plain object
        const notesList = await Note.find().lean();

        // 2. Nếu không có dữ liệu hoặc mảng rỗng
        if(!notesList) {
            return res.status(404).json({ message: "no Note found" })
        }
        
        // 3. Trả về kết quả
        return res.status(200).json(notesList)
        
    } catch(error) {
        console.error(`[apiGetAllNotes] Failed: ${error}`)
        return res.status(500).json({ message: "internal server error"})
    }
}
export const apiGetNoteByID = async (req,res) => {
    const { id } = req.params;
    try {
            
        // 1. Lấy note bằng ID, trả về plain object
        const note = await Note.findById(id).lean();

        // 2. Nếu note không tồn tại ---
        if(!note) {
            return res.status(404).json({ message: `Note not found (id: ${id})`})
        }

        // 3. Trả về kết quả
        return res.status(200).json(note);

    } catch(error) {
        console.error(`[apiGetNoteByID] Failed (id:${id}): ${error}`);
        return res.status(500).json({ message: "Internal server error"});
    }
}
export const apiCreateNote = async (req,res) => {
    try {
        const { title,content,color } = req.body;

        
        // 1. Tạo và lưu note mới ra note mới
        const note = new Note({title,content,color});
        const savedNote = await note.save();
        
        // 2. Trả về kết quả
        return res.status(201).json(savedNote);

    } catch(error) {
        console.error(`[apiCreateNote] Failed: ${error}`)
        return res.status(500).json({ message:"internal server error" })
    }
}

export const apiUpdateNoteByID = async (req,res) => {

    const { id } = req.params;
    try {
        const { title,content,color } = req.body;

        
        // 1. Cập nhật dữ liệu trên database 
        const updatedNote = await Note.findByIdAndUpdate(id,{title,content,color},{new:true})

        // 2. Nếu dữ liệu cập nhật không thành công
        if(!updatedNote) { 
            return res.status(404).json({ message:"Note not found" })
        }

        // 3. Trả về kết quả 
        return res.status(200).json(updatedNote)

    } catch(error) {
        console.error(`[apiUpdateNoteByID] Failed (id: ${id}): ${error}`)
        return res.status(500).json({message:"Internal server error"})
    }
}
export const apiRemoveNoteByID = async (req,res) => {
    const { id } = req.params;

    try {

        // 1. Xóa Note bằng ID
        const deletedNote = await Note.findByIdAndDelete(id);
        
        // 2. Nếu Note chưa được xóa
        if(!deletedNote) {
            return res.status(404).json({ message:`Note not found (${id})` } )
        }

        // 3. Trả về kết quả thành công
        return res.status(200).json({ message:`Successfully removed note (${id})` })

    } catch(error) {
        console.error(`[apiRemoveNoteByID] Failed (id: ${id}): ${error}`)
        return res.status(500).json({ message:"Internal server error" })
    }
}

export const apiPatchNoteByID = async (req,res) => {
    const { id } = req.params;

    try{

        const updates = req.body;

        //. Update ID và UPDATE
        const updatedNote = await Note.findByIdAndUpdate(id,
            { $set: updates },
            { new:true }
        )

        //. Nếu Note không tòn tại
        if(!updatedNote)
            return res.status(404).json({ message:`Note not found ${id}` })

        //. Gửi kết quả 
        return res.status(200).json(updatedNote);

    } catch(error) {
        console.error(`[apiPatchNoteByID] Failed (id: ${id}): ${error}`)
        return res.status(500).json({ message:"Internal server error" })
    }
}