import React, { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { apiGetAllNotes } from '../script/api.js'
import { useNotes } from '../themes/NotesProvider.jsx';
import { Link, useParams } from 'react-router-dom'
import NoteCard from '../component/NoteCard.jsx';
import { Outlet } from 'react-router-dom';
import { FaPlus } from "react-icons/fa";
import NoteCreateForm from '../component/NoteCreateForm.jsx';

function Modal({isOpen,onClose,children }) {
  if(!isOpen) return;
  return (
    <div 
      className='fixed inset-0 flex justify-center items-center'
      style={{ backgroundColor: 'rgba(0,0,0,0.2)'}}
      onClick={onClose}
    >
      <div onClick={(e) => {e.stopPropagation()}}>
        { children }
      </div>
    </div>
  )
}
export default function HomePage() {
    const { notes, setNotes, loading, error, updatePatchNote, LinkNote, handleSelectedNote  } = useNotes();
    const [isOpen,setOpen] = useState(false);

    const { id } = useParams();

    if(loading) return (<div><h2 className='text-4xl mt-8 text-center font-bold'>Loading ...</h2></div>)
    if(error) return (<div><h2 className='text-4xl mt-8 text-center font-bold'>Error: {error}</h2></div>)
    return (
        <div className='mx-auto container px-4 mt-16'>
            <div className='flex gap-4'>
                <div className='relative'>
                  <div className='relative bg-gray-100 p-4 rounded-lg flex flex-col gap-8 w-[360px] h-[80vh]' style={{ overflowY: 'auto'}}>
                      {notes.size > 0 ? (
                          Array.from(notes.values()).map(item => (
                              <NoteCard note={item} key={item._id}/>
                          ))
                      ) : (
                          <p>No Notes Found</p>
                      )}

                  </div>
                  <button 
                    className='absolute left-0 translate-y-[-100%] top-[-8px] w-[40px] aspect-square bg-gray-200 hover:bg-gray-300 cursor-pointer flex items-center justify-center rounded-lg'
                    onClick={() => setOpen(true)}
                  >
                    <FaPlus />
                  </button>
                </div>
                <div className='flex-1 flex overflow-x-hidden'>
                    <div className='flex-1 flex flex-col gap-4 w-full'>
                      { LinkNote.size > 0 &&
                      <div className='flex gap-2 bg-gray-100 p-2 gap-2' style={{ overflowX: 'auto'}}>
                        {Array.from(LinkNote).map(item_id => (
                          <div 
                            key={item_id} 
                            className='flex flex-nowrap items-center justify-center gap-1'
                          >
                            <Link 
                              className={`px-2 bg-gray-200 hover:bg-gray-300  font-bold text-gray-400 hover:text-gray-500 h-[28px] cursor-pointer text-nowrap`} 
                              to={`/notes/${item_id}`}
                            >
                                { notes.get(item_id)?.title }
                            </Link>
                          </div>
                        ))}
                      </div>
                      }
                      <div className='flex-1 flex items-center justify-center'>
                        <Outlet />
                      </div>
                    </div>
                </div>
            </div>
            <Modal 
              isOpen={isOpen}
              onClose={() => setOpen(false)}
            >
              <NoteCreateForm />
            </Modal>
        </div>
    )
}