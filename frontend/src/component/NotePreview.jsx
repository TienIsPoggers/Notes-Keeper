import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useNotes } from '../themes/NotesProvider';
import toast from 'react-hot-toast';

export default function NotePreview() {
    const { handleSelectedNote, removeNote, updatePatchNote, LinkNote, notes } =  useNotes();
    const { id } = useParams();
    
    const [title,setTitle] = useState('')
    const [content,setContent] = useState(''); 
    const [saveState,setSaveState] = useState(false);
    const [deleteState,setDeleteState] = useState(false);
    
    const note = notes.get(id);
    
    useEffect(() => {
        setTitle(note?.title || '')
        setContent(note?.content || '')
    },[id,note])

    const handleSavingContent = async() => {
        if(saveState) return;
        if(note?.title?.trim() === title?.trim() && note?.content?.trim() === content?.trim()) {
            toast("Please change something before save");
            return;
        }
        setSaveState(true);
        await updatePatchNote(id,{ title: title, content: content});
        setSaveState(false);
    }

    const handleDeleteContent = async () => {
        if(deleteState) return;
        setDeleteState(true);
        await removeNote(id);
        setDeleteState(false);
    }

    if(!LinkNote.has(id) || !note) return <div className='w-full flex items-center justify-center'><h2 className='flex-1 text-center text-4xl font-bold text-gray-400'>No Note has opened</h2></div>
    return (
        <div className='h-full w-full bg-gray-100 p-4'>
            <div className='flex flex-col gap-2 h-full'>
                <div className='flex justify-between'>
                    <h2 className='text-xl font-bold text-gray-400'>{ title }</h2>
                    <button 
                        className='text-xl font-bold text-gray-400 hover:text-gray-600 cursor-pointer'
                        onClick={() => handleSelectedNote(id,false)}
                    >
                        X
                    </button>
                </div>
                <hr className='border-t-2 border-gray-400'></hr>
                <textarea value={content} onChange={e => setContent(e.target.value)} className='border-2 border-gray-300 text-gray-600 h-full p-2 outline-none'></textarea>
                <div className='flex justify-end gap-2'>
                    <button 
                        className='bg-green-400 hover:bg-green-500 cursor-pointer text-white font-bold px-4 py-2 rounded-lg'
                        disabled={saveState}
                        onClick={() => handleSavingContent()}
                    >
                        { saveState ? "Saving..." : "Save"}
                    </button>
                    <button 
                        className='bg-red-400 hover:bg-red-500 cursor-pointer text-white font-bold px-4 py-2 rounded-lg'
                        disabled={deleteState}
                        onClick={() => handleDeleteContent()}
                    >
                        { deleteState ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
            
        </div>
    )
}