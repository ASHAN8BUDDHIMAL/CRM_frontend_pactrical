import client from '../../../libs/axios';

interface NotePayload {
  title: string;
  description?: string;
  status?: string;
  image?: string;
  dueDate?: string | null;
}

interface Note {
  _id: string;
  title: string;
  description?: string;
  status: string;
  image?: string;
  dueDate?: string | Date | null;
}

export const getNotes = async (): Promise<Note[]> => {
  const { data } = await client.get<{ data: Note[] }>('/notes');
  return data.data;
};

export const getNoteById = async (id: string): Promise<Note> => {
  const { data } = await client.get<{ data: Note }>(`/notes/${id}`);
  return data.data;
};

export const createNote = async (payload: NotePayload): Promise<Note> => {
  const { data } = await client.post<{ data: Note }>('/notes', payload);
  return data.data;
};

export const updateNote = async (id: string, payload: NotePayload): Promise<Note> => {
  const { data } = await client.put<{ data: Note }>(`/notes/${id}`, payload);
  return data.data;
};

export const deleteNote = async (id: string): Promise<void> => {
  await client.delete(`/notes/${id}`);
};
