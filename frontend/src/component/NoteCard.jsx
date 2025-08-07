import React, { useEffect, useRef, useState } from 'react'
import { FaEdit } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";
import { useNotes } from '../themes/NotesProvider';
import { Link } from 'react-router-dom';
function NoteCard({ note }) {
    const { updatePatchNote, handleSelectedNote, LinkNote } = useNotes();
    const [editingTitle,setEditingTitle] = useState(LinkNote.has(note?._id));
    const toggleEditing = async (editState) => {
        handleSelectedNote(note?._id,editState)
        setEditingTitle(editState);
    }
    return (
        <div className='bg-gray-200 p-4 rounded-lg shadow-md w-full'>
            <div className='flex flex-col'>
                {/* Header */}
                <div className='flex items-center justify-center gap-4'>
                    <h2 className='flex-1 text-xl font-bold'>{ note?.title }</h2>
                    <Link
                        onClick={() => toggleEditing(true)}
                        className='text-green-400 hover:text-green-500 cursor-pointer' 
                    >
                        <FaEdit size={22} className="text-gray-500" />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default React.memo(NoteCard, (prev, next) => {
    return (
        prev.note?._id === next.note?._id && 
        prev.note?.title === next.note?.title &&
        prev.note?.content === next.note?.content &&
        prev.note?.color === next.note?.color
    );
});