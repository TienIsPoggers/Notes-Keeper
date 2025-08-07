import express from 'express';
import { validateObjectId } from '../middleware/validate.js';
import { validateNoteInput } from '../middleware/validateNoteInput.js';
import { apiGetAllNotes,apiGetNoteByID,apiCreateNote,apiUpdateNoteByID,apiRemoveNoteByID,apiPatchNoteByID } from '../controller/notesController.js'; 

const router = express.Router();

router.get('/',apiGetAllNotes);
router.get('/:id',validateObjectId,apiGetNoteByID);
router.post('/',validateNoteInput, apiCreateNote);
router.put('/:id',validateObjectId,validateNoteInput,apiUpdateNoteByID);
router.delete('/:id',validateObjectId,apiRemoveNoteByID);
router.patch('/:id',validateObjectId,apiPatchNoteByID)
export default router;