# Notes CRUD API Setup Guide

This document explains how the Notes RESTful API was added to the RoyalCity backend, and how the frontend consumes it with Axios + TanStack Query.

---

## Task Overview

**Task:** Create a Simple RESTful API into this backend (30 mins)

Add a basic CRUD (Create, Read, Update, Delete) API for a "Notes" application.

**Requirements:**

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/notes` | Create a new note |
| `GET` | `/notes` | Retrieve all notes |
| `GET` | `/notes/:id` | Retrieve a specific note by ID |
| `PUT` | `/notes/:id` | Update a note |
| `DELETE` | `/notes/:id` | Delete a note |

- Store notes in an **in-memory** array (no database).
- Results show on the server console and on a simple frontend page at `/notes`.

---

## Prerequisites

- Node.js 18+
- npm

---

## 1. Install dependencies

Navigate to the project:

```bash
cd royalcity
```

Install dependencies:

```bash
npm install
```

---

## 2. Configure the API base URL

Ensure the frontend `.env` (or `.env.local`) has:

```env
VITE_API_BASE_URL=http://localhost:4006/api/v1
```

---

## 3. Start the backend

```bash
npm run server
```

(or whatever script starts the Express server — typically `node server/server.js` / `npm run dev` depending on your setup)

The API runs at:

```
http://localhost:4006/api/v1
```

---

## 4. Start the frontend

In another terminal:

```bash
npm run dev
```

Open the Notes page:

```
http://localhost:8000/notes
```

(port may differ depending on Vite)

---

## 5. Test the endpoints

Base path: `http://localhost:4006/api/v1`

### Create a note

```
POST /api/v1/notes
Content-Type: application/json

{
  "title": "My first note",
  "content": "Hello from the Notes API"
}
```

Successful response:

```json
{
  "success": true,
  "note": {
    "id": 1,
    "title": "My first note",
    "content": "Hello from the Notes API",
    "createdAt": "2026-07-15T00:00:00.000Z",
    "updatedAt": "2026-07-15T00:00:00.000Z"
  }
}
```

Server console also logs:

```text
[Notes] Created: { id: 1, title: '...', ... }
```

### Get all notes

```
GET /api/v1/notes
```

```json
{
  "success": true,
  "notes": [ ... ]
}
```

### Get one note

```
GET /api/v1/notes/1
```

### Update a note

```
PUT /api/v1/notes/1
Content-Type: application/json

{
  "title": "Updated title",
  "content": "Updated content"
}
```

### Delete a note

```
DELETE /api/v1/notes/1
```

```json
{
  "success": true,
  "message": "Note deleted successfully"
}
```

---

# How the backend works

```
Client (browser / Postman)
    │
    ▼
HTTP request → /api/v1/notes[/:id]
    │
    ▼
Express app.js
    │  app.use('/api/v1', note)
    ▼
noteRoute.js
    │  maps method + path → controller
    ▼
noteController.js
    │  reads/writes in-memory `notes` array
    ▼
JSON response (+ console.log on create/update/delete)
```

### Key files

| File | Role |
|------|------|
| `server/app.js` | Mounts the notes router under `/api/v1` |
| `server/routes/noteRoute.js` | Declares CRUD routes |
| `server/controllers/noteController.js` | Business logic + in-memory storage |

### In-memory storage

Inside `noteController.js`:

```js
let notes = [];
let nextId = 1;
```

- Each create pushes a note with an auto-incrementing `id`.
- Data lives only in process memory — restarting the server clears all notes.
- Create / update / delete also `console.log` so you can verify changes in the terminal.

### Route wiring

```js
// server/routes/noteRoute.js
router.route('/notes').get(getNotes).post(createNote);
router.route('/notes/:id').get(getNoteById).put(updateNote).delete(deleteNote);
```

Mounted in `app.js`:

```js
app.use('/api/v1', note);
```

So the full paths become `/api/v1/notes` and `/api/v1/notes/:id`.

---

# How the frontend works

The UI is layered so each file has one job:

```
Notes.jsx (page UI)
    │
    ▼
useNoteQueries.js (TanStack Query hooks)
    │
    ▼
api/notes/Note.js (atomic API functions)
    │
    ▼
api/ApiClient.js (shared Axios instance)
    │
    ▼
Backend /api/v1/notes
```

---

## 1. Axios `apiClient` (shared HTTP client)

**File:** `src/api/ApiClient.js`

A single Axios instance is created once and reused everywhere:

```js
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
```

**What it does:**

- Sets `baseURL` from `VITE_API_BASE_URL` (e.g. `http://localhost:4006/api/v1`), so callers only write paths like `/notes`.
- Attaches a Bearer token from `localStorage` on every request (if present).
- Normalizes response errors so consumers get `error.response?.data` (or a `{ message }` object) instead of the raw Axios error.

This is the **one place** HTTP configuration lives — auth headers, base URL, error shape.

---

## 2. Atomic Notes API functions

**File:** `src/api/notes/Note.js`

Thin wrappers around `apiClient` — one function per endpoint, no React, no caching:

```js
export async function getNotes() {
  const { data } = await apiClient.get('/notes');
  return data;
}

export async function createNote(payload) {
  const { data } = await apiClient.post('/notes', payload);
  return data;
}

export async function updateNote(id, payload) {
  const { data } = await apiClient.put(`/notes/${id}`, payload);
  return data;
}

export async function deleteNote(id) {
  const { data } = await apiClient.delete(`/notes/${id}`);
  return data;
}
```

**Why atomic?**

- Easy to test and reuse.
- TanStack Query (or anything else) can call them as `queryFn` / `mutationFn`.
- The page never talks to Axios directly.

---

## 3. TanStack Query hooks

**File:** `src/hooks/useNoteQueries.js`

TanStack Query sits between the API functions and the UI. It handles:

- fetching + caching
- loading / error states
- refetching after mutations

### Query key

```js
export const NOTE_QUERY_KEY = ['notes'];
```

All notes-related cache entries share this key so mutations can invalidate them together.

### Read — `useNotesQuery`

```js
export function useNotesQuery() {
  return useQuery({
    queryKey: NOTE_QUERY_KEY,
    queryFn: getNotes,
  });
}
```

On mount (and when the key is invalidated), React Query calls `getNotes()` and caches the result.

### Write — mutations

Each mutation:

1. Calls the matching atomic API function.
2. On success, **invalidates** `NOTE_QUERY_KEY` so the list refetches automatically.

```js
export function useCreateNoteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTE_QUERY_KEY });
    },
  });
}

// update & delete follow the same pattern
```

`App.jsx` wraps the app in `QueryClientProvider` so these hooks work:

```js
const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  ...
</QueryClientProvider>
```

---

## 4. Notes page (`Notes.jsx`)

**File:** `src/pages/Notes.jsx`

**Route:** `/notes` (see `App.jsx` + Navbar link)

The page only manages local UI state and wires hooks to events.

### Hooks used

```js
const { data, isLoading, error: queryError } = useNotesQuery();

const createMutation = useCreateNoteMutation();
const updateMutation = useUpdateNoteMutation();
const deleteMutation = useDeleteNoteMutation();

const notes = data?.notes ?? [];
```

| Hook | Purpose |
|------|---------|
| `useNotesQuery` | Load & cache the notes list (`isLoading`, `queryError`, `data.notes`) |
| `useCreateNoteMutation` | Submit create form → `POST /notes` → invalidate list |
| `useUpdateNoteMutation` | Save edit → `PUT /notes/:id` → invalidate list |
| `useDeleteNoteMutation` | Delete → `DELETE /notes/:id` → invalidate list |

### Local UI state

```js
const [title, setTitle] = useState('');
const [content, setContent] = useState('');
const [editingNote, setEditingNote] = useState(null);
```

- `title` / `content` — create form fields.
- `editingNote` — when set, that list item switches to edit mode (inline inputs).

### Create flow

```js
await createMutation.mutateAsync({ title, content });
setTitle('');
setContent('');
```

1. Form submit → `mutateAsync` → `createNote` → `apiClient.post('/notes', ...)`.
2. On success, query cache is invalidated → list refetches.
3. Form fields are cleared.

### Update flow

```js
handleStartEdit(note)  → setEditingNote({ id, title, content })
handleUpdate()         → updateMutation.mutateAsync({ id, payload })
                       → setEditingNote(null)
```

### Delete flow

```js
deleteMutation.mutate(id);
```

If the deleted note was being edited, edit mode is cleared.

### Rendering

- Shows `Loading...` while the query is pending.
- Shows `queryError.message` if the fetch fails.
- Maps `notes` into a list; each item can toggle between view and edit UI.
- Buttons use `isPending` from mutations to disable while a request is in flight.

---

## End-to-end flow (Create example)

```
User fills form on /notes and clicks "Create Note"
    │
    ▼
Notes.jsx → createMutation.mutateAsync({ title, content })
    │
    ▼
useCreateNoteMutation → mutationFn: createNote
    │
    ▼
Note.js → apiClient.post('/notes', payload)
    │
    ▼
ApiClient → POST http://localhost:4006/api/v1/notes
    │
    ▼
noteRoute → createNote controller
    │
    ▼
notes.push(note) + console.log('[Notes] Created:', note)
    │
    ▼
201 JSON { success, note }
    │
    ▼
onSuccess → invalidateQueries(['notes'])
    │
    ▼
useNotesQuery refetches → UI list updates
```

---

## Notes

- In-memory storage is wiped when the backend process restarts.
- Full API paths are under `/api/v1` (e.g. `/api/v1/notes`).
- The frontend should never hardcode the host — always go through `apiClient` and `VITE_API_BASE_URL`.
- Prefer invalidating queries after mutations so the UI stays in sync without manual refetch calls in the page.
