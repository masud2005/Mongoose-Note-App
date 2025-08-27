import express, { Request, Response } from 'express'
import { Note } from '../model/notes.model';

export const notesRoutes = express.Router()

// Create note
notesRoutes.post("/create-note", async (req: Request, res: Response) => {

    // approach 1
    // const myNote = new Note({
    //     title: "Learning express",
    //     content: "I am Learning express",
    //     tags: {
    //         label: "Database",
    //     }
    // })

    // await myNote.save();

    // approach 2
    const body = req.body;
    const myNote = await Note.create(body)

    res.status(201).json({
        success: true,
        message: "Note created successfully",
        note: myNote
    })
})

// Get all notes
notesRoutes.get("/", async (req: Request, res: Response) => {

    const notes = await Note.find().populate("user");

    res.status(201).json({
        success: true,
        message: "Fetch all notes successfully",
        notes
    })
})

// Get single note
notesRoutes.get("/:noteId", async (req: Request, res: Response) => {
    const noteId = req.params.noteId;
    // ‍approach-1
    // const note = await Note.findOne({ _id: noteId })
    // ‍approach-2
    const note = await Note.findById(noteId);

    res.status(201).json({
        success: true,
        message: "Fetch single note successfully",
        note
    })
})

// Update single note
notesRoutes.patch("/:noteId", async (req: Request, res: Response) => {
    const noteId = req.params.noteId;
    const updatedBody = req.body;
    // approach-1
    const note = await Note.findByIdAndUpdate(noteId, updatedBody, { new: true });
    // approach-2
    // const note = await Note.findOneAndUpdate({ _id: noteId }, updatedBody, { new: true });
    // approach-3
    // const note = await Note.updateOne({ _id: noteId }, updatedBody);

    res.status(201).json({
        success: true,
        message: "Updated single note successfully",
        note
    })
})

// Delete single note
notesRoutes.delete("/:noteId", async (req: Request, res: Response) => {
    const noteId = req.params.noteId;
    // approach-1
    // const note = await Note.findByIdAndDelete(noteId, { new: true });
    // approach-2
    const note = await Note.findOneAndDelete({ _id: noteId }, { new: true });
    // approach-3
    // const note = await Note.deleteOne({ _id: noteId });

    res.status(201).json({
        success: true,
        message: "Delete single note successfully",
        note
    })
})