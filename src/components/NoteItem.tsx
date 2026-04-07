import { useState } from 'react';
import type { Note } from '../types';

interface NoteItemProps {
  note: Note;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
}

export function NoteItem({ note, onToggle, onDelete, onUpdate }: NoteItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(note.title);

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onUpdate(note.id, trimmed);
    setIsEditing(false);
  };

  return (
    <li className={`note-item ${note.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <>
          <input value={draft} onChange={(event) => setDraft(event.target.value)} />
          <button onClick={saveEdit}>Сохранить</button>
          <button
            onClick={() => {
              setDraft(note.title);
              setIsEditing(false);
            }}
          >
            Отмена
          </button>
        </>
      ) : (
        <>
          <span>{note.title}</span>
          <div className="actions">
            <button onClick={() => onToggle(note.id)}>
              {note.completed ? 'Вернуть' : 'Выполнено'}
            </button>
            <button onClick={() => setIsEditing(true)}>Изменить</button>
            <button onClick={() => onDelete(note.id)}>Удалить</button>
          </div>
        </>
      )}
    </li>
  );
}
