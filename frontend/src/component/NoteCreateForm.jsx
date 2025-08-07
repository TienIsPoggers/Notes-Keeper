import React, { useState } from 'react'
import { useNotes } from '../themes/NotesProvider';
import toast from 'react-hot-toast';

export default function NoteCreateForm() {
    const { notes, addNewNote } = useNotes();
    const [saveState,setSaveState] = useState(false);
    const [title,setTitle] = useState('');
    const [content,setContent] = useState('');
    const handleSumbitForm = async (e) => {
        e.preventDefault();
        if(saveState) return;
        if(!title.trim() || !content.trim()) {
            toast("Make Sure to fill all fields")
            return;
        }
        if(Array.from(notes.values()).some(note => note?.title.trim().toLowerCase() === title.trim().toLowerCase())) {
            toast("This title of note has exist")
            return
        }
        setSaveState(true);
        await addNewNote({ title:title.trim(), content:content.trim() });
        setTitle('');
        setContent('');
        setSaveState(false);
    }
    return (
        <div className='min-w-[500px] bg-white px-4 py-6 rounded-lg'>
            <div className='flex flex-col gap-2 '>
                <h2 className='text-2xl font-bold text-gray-400'>Note Create Form</h2>
                <hr className='border-b-1 border-gray-400 rounded-lg mb-4'></hr>
                <form onSubmit={handleSumbitForm} className='flex flex-col gap-2 items-start'>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor='title' className='font-bold'>Title: </label>
                        <input 
                            id='title' 
                            value={title} 
                            onChange={e => setTitle(e.target.value)} 
                            placeholder='Please fill title...'
                            className='border-2 border-gray-400 p-2 rounded-lg'
                        ></input>
                    </div>
                    <div className='flex flex-col gap-1 w-full'>
                        <label htmlFor='content' className='font-bold'>Content: </label>
                        <textarea 
                            id='content' 
                            value={content} 
                            onChange={e => setContent(e.target.value)} 
                            placeholder='Please fill content...'
                            className='border-2 border-gray-400 p-2 rounded-lg'
                            rows={10}
                        ></textarea>
                    </div>
                <button 
                    className='ml-auto bg-green-400 hover:bg-green-500 cursor-pointer text-white font-bold px-4 py-2 rounded-lg'
                    disabled={saveState}
                    type='submit'
                >
                    { saveState ? "Saving..." : "Save"}
                </button>
                </form>
            </div>
        </div>
    )
}
