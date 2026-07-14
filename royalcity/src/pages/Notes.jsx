import { useState } from 'react';
import {
  useNotesQuery,
  useCreateNoteMutation,
  useUpdateNoteMutation,
  useDeleteNoteMutation,
} from '../hooks/useNoteQueries';

function Notes() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const [editingNote, setEditingNote] = useState(null);

  const { data, isLoading, error: queryError } = useNotesQuery();

  const createMutation = useCreateNoteMutation();
  const updateMutation = useUpdateNoteMutation();
  const deleteMutation = useDeleteNoteMutation();

  const notes = data?.notes ?? [];

  const handleCreate = async (e) => {
    e.preventDefault();

    await createMutation.mutateAsync({
      title,
      content,
    });

    setTitle('');
    setContent('');
  };

  const handleStartEdit = (note) => {
    setEditingNote({
      id: note.id,
      title: note.title,
      content: note.content,
    });
  };

  const handleUpdate = async () => {
    await updateMutation.mutateAsync({
      id: editingNote.id,
      payload: {
        title: editingNote.title,
        content: editingNote.content,
      },
    });

    setEditingNote(null);
  };

  const handleDelete = (id) => {
    deleteMutation.mutate(id);

    if (editingNote?.id === id) {
      setEditingNote(null);
    }
  };

  return (
    <div className='container py-10 max-w-2xl'>
      <h1 className='text-3xl font-bold mb-6'>Notes</h1>

      <form onSubmit={handleCreate} className='space-y-4 mb-10'>
        <input
          className='w-full border rounded p-2'
          placeholder='Title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className='w-full border rounded p-2'
          placeholder='Content'
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button className='btn' disabled={createMutation.isPending}>
          Create Note
        </button>
      </form>

      {queryError && <p className='text-red-500'>{queryError.message}</p>}

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul className='space-y-4'>
          {notes.map((note) => {
            const isEditing = editingNote?.id === note.id;

            return (
              <li key={note.id} className='border rounded p-4'>
                {isEditing ? (
                  <>
                    <input
                      className='w-full border rounded p-2 mb-3'
                      value={editingNote.title}
                      onChange={(e) =>
                        setEditingNote({
                          ...editingNote,
                          title: e.target.value,
                        })
                      }
                    />

                    <textarea
                      className='w-full border rounded p-2'
                      rows={4}
                      value={editingNote.content}
                      onChange={(e) =>
                        setEditingNote({
                          ...editingNote,
                          content: e.target.value,
                        })
                      }
                    />

                    <div className='flex gap-3 mt-4'>
                      <button
                        className='btn'
                        onClick={handleUpdate}
                        disabled={updateMutation.isPending}
                      >
                        Update
                      </button>

                      <button
                        className='btn'
                        onClick={() => setEditingNote(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className='font-bold'>{note.title}</h2>

                    <p className='mt-2'>{note.content}</p>

                    <div className='flex gap-3 mt-4'>
                      <button onClick={() => handleStartEdit(note)}>
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(note.id)}
                        disabled={deleteMutation.isPending}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Notes;
