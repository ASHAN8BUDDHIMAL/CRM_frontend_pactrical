interface Note {
  _id: string;
  title: string;
  description?: string;
  status: string;
  image?: string;
  dueDate?: string | Date | null;
}

interface NoteForm {
  title: string;
  description: string;
  status: string;
  image: string;
  dueDate: string;
}

export const formatDueDate = (dueDate?: string | Date | null): string => {
  if (!dueDate) return 'No due date';
  const date = new Date(dueDate);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

export const mapNoteToForm = (note: Note): NoteForm => ({
  title: note.title,
  description: note.description || '',
  status: note.status,
  image: note.image || '',
  dueDate: note.dueDate ? new Date(note.dueDate).toISOString().split('T')[0] : '',
});
