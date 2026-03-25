import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppShell from '../Layout/AppShell';
import Button from '../components/ui/Button';
import EmptyNotes from '../components/EmptyNotes';
import NoteCard from '../components/NoteCard';
import DeleteNoteModal from '../components/DeleteNoteModal';
import { deleteNote, getNotes } from '../features/notes/services/noteService';

interface Note {
  _id: string;
  title: string;
  description?: string;
  status: string;
  image?: string;
  dueDate?: string | Date | null;
}

const NotesListPage = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [deleting, setDeleting] = useState<boolean>(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getNotes();
      setNotes(data);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(axiosErr.response?.data?.message || 'Could not load notes right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const onConfirmDelete = async () => {
    if (!selectedNote) return;

    setDeleting(true);
    try {
      await deleteNote(selectedNote._id);
      setSelectedNote(null);
      await fetchNotes();
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      setError(axiosErr.response?.data?.message || 'Delete failed');
    } finally {
      setDeleting(false);
    }
  };

  const actions = (
    <>
      <Button variant="outline">Sort By</Button>
      <Button variant="outline">Filter</Button>
      <Link to="/notes/new">
        <Button>Add Notes</Button>
      </Link>
    </>
  );

  return (
    <AppShell title="Notes" actions={actions}>
      {loading ? <div className="rounded-card border border-venture-line bg-white p-6">Loading notes...</div> : null}

      {!loading && error ? <div className="mb-4 rounded-card border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div> : null}

      {!loading && notes.length === 0 ? <EmptyNotes /> : null}

      {!loading && notes.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {notes.map((note) => (
            <NoteCard key={note._id} note={note} onDelete={setSelectedNote} />
          ))}
        </div>
      ) : null}

      <DeleteNoteModal
        open={Boolean(selectedNote)}
        note={selectedNote}
        onCancel={() => setSelectedNote(null)}
        onConfirm={onConfirmDelete}
        isLoading={deleting}
      />
    </AppShell>
  );
};

export default NotesListPage;
