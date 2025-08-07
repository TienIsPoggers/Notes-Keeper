import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiRequest } from "../script/api";
import { useNavigate } from "react-router-dom";

const NotesContext = createContext();

export function NotesProvider({ children }) {
    const [notes,setNotes] = useState(new Map());
    const [LinkNote,setLinkNote] = useState(new Set());
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);
    
    async function fetchNotes() {
        setError(null);
        setLoading(true);

        try {
            const data = await apiRequest('/notes');
            setNotes(new Map(data.map(note => [note._id,note])));

        } catch (error) {
            toast.error(error?.message || "Failed to fetch all notes");
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function addNewNote(updateFields) {
        try {
            const data = await apiRequest('/notes',{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(updateFields)
            })
            setNotes(prev => {
                const newMap = new Map(prev);
                newMap.set(data._id,data);
                return newMap;
            })
            toast.success("Success to create new note");
        } catch (error) {
            toast.error(`[fetchPutNote] failed (id${id}): ${error.message}`);
        }
    }

    async function removeNote(id) {
        const prevNotes = new Map(notes);
        const prevLinkNotes = new Set(LinkNote);

        setNotes(prev => {
            const newMap = new Map(prev);
            newMap.delete(id)
            return newMap;
        })
        setLinkNote(prev => {
            const newSet = new Set(prev);
            newSet.delete(id)
            return newSet;
        })

        try {
            await apiRequest(`/notes/${id}`,{method:"DELETE"})
            toast.success(`Successfully removed note (ID: ${id})`)
        } catch (error) {
            toast.error(`[removeNote] Failed (${id}): ${error.message}`)
            setNotes(prev => {
                const newMap = new Map(prev);
                newMap.set(id,prevNotes.get(id))
                return newMap;
            })
            setNotes(prev => {
                const newSet = new Set(prev);
                newSet.add(id,prevLinkNotes.get(id))
                return newSet;
            })
        }
    }

    async function updatePatchNote(id,updateFields) {
        if( !notes.has(id) ) {
            console.warn(`Note with id ${id} not found`)
            return
        }
        
        setNotes(prev => {
            const updated = new Map(prev);
            updated.set(id,{...updated.get(id),...updateFields})
            return updated
        })

        try {

            await apiRequest(`/notes/${id}`,{
                method:"PATCH",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(updateFields)
            })

            toast.success(`Success to update title of object id (${id})`)

        } catch(error) {
            toast.error(`[fetchPutNote] failed (id${id}): ${error.message}`);
            setNotes(prev => {
                const updated = new Map(prev);
                updated.set(id,prevNotes);
                return updated
            })
        }
    }

    const handleSelectedNote = (id, setEdit) => {
        setLinkNote(prev => {
            const newSet = new Set(prev);
            if(setEdit) {
                newSet.add(id,notes.get(id));
            } else {
                newSet.delete(id);
            }
            return setLinkNote(newSet);
        })
    }    

    useEffect(() => {
        fetchNotes();
    },[])

    return (
        <NotesContext.Provider value={{ notes, setNotes, loading, error, updatePatchNote, LinkNote, handleSelectedNote, addNewNote, removeNote }}>
            { children }
        </NotesContext.Provider>
    )
}

export const useNotes = () => useContext(NotesContext);