import { createNoteService, getUserNotesService } from "../services/noteService.js";

export const createNote = async (req, res) => {
  const note = await createNoteService(
    req.userId,
    req.body.title,
    req.body.content
  );
  res.json(note);
};

export const getNotes = async (req, res) => {
  const notes = await getUserNotesService(req.userId);
  res.json(notes);
};