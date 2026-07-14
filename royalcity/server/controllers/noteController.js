const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');

let notes = [];
let nextId = 1;

// Create a new note
exports.createNote = asyncErrorHandler(async (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            success: false,
            message: 'Title and content are required',
        });
    }

    const now = new Date().toISOString();
    const note = {
        id: nextId++,
        title,
        content,
        createdAt: now,
        updatedAt: now,
    };

    notes.push(note);
    console.log('[Notes] Created:', note);

    res.status(201).json({
        success: true,
        note,
    });
});

// Get all notes
exports.getNotes = asyncErrorHandler(async (req, res) => {
    res.status(200).json({
        success: true,
        notes,
    });
});

// Get a single note by ID
exports.getNoteById = asyncErrorHandler(async (req, res) => {
    const id = Number(req.params.id);
    const note = notes.find((n) => n.id === id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: 'Note not found',
        });
    }

    res.status(200).json({
        success: true,
        note,
    });
});

// Update a note
exports.updateNote = asyncErrorHandler(async (req, res) => {
    const id = Number(req.params.id);
    const note = notes.find((n) => n.id === id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: 'Note not found',
        });
    }

    const { title, content } = req.body;

    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;
    note.updatedAt = new Date().toISOString();

    console.log('[Notes] Updated:', note);

    res.status(200).json({
        success: true,
        note,
    });
});

// Delete a note
exports.deleteNote = asyncErrorHandler(async (req, res) => {
    const id = Number(req.params.id);
    const index = notes.findIndex((n) => n.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Note not found',
        });
    }

    const [deleted] = notes.splice(index, 1);
    console.log('[Notes] Deleted:', deleted);

    res.status(200).json({
        success: true,
        message: 'Note deleted successfully',
    });
});
