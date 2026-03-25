import Button from './ui/Button';
import Modal from './ui/Modal';

interface Note {
  title?: string;
}

interface DeleteNoteModalProps {
  open: boolean;
  note: Note | null;
  onCancel: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}

const DeleteNoteModal = ({ open, note, onCancel, onConfirm, isLoading }: DeleteNoteModalProps) => {
  return (
    <Modal
      open={open}
      title="Delete note"
      onClose={onCancel}
      footer={[
        <Button key="cancel" variant="outline" onClick={onCancel}>
          Cancel
        </Button>,
        <Button key="delete" variant="danger" isLoading={isLoading} onClick={onConfirm}>
          Delete
        </Button>,
      ]}
    >
      <p className="text-sm text-zinc-600">
        Are you sure you want to delete{' '}
        <span className="font-semibold text-zinc-900">{note?.title || 'this note'}</span>? This action cannot be undone.
      </p>
    </Modal>
  );
};

export default DeleteNoteModal;
