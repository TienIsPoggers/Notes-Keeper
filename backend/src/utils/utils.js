export const isValidNoteInput  = (...strs) => {
    return strs.every(field => field && typeof field === 'string' && field.trim());
}