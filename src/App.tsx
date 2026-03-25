import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotesListPage from './pages/NotesListPage';
import NoteFormPage from './pages/NoteFormPage';
import ProtectedRoute from './Layout/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/notes" element={<NotesListPage />} />
        <Route path="/notes/new" element={<NoteFormPage mode="create" />} />
        <Route path="/notes/:id/edit" element={<NoteFormPage mode="edit" />} />
      </Route>

      <Route path="*" element={<Navigate to="/notes" replace />} />
    </Routes>
  );
}

export default App;
