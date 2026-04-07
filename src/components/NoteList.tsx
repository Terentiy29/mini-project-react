import type { Note } from '../types';
import { NoteItem } from './NoteItem';

interface NoteListProps {
  notes: Note[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
}

export function NoteList({ notes, onToggle, onDelete, onUpdate }: NoteListProps) {
  if (notes.length === 0) {
    return <p className="empty">Список пуст. Добавьте первую заметку.</p>;
  }

  return (
    <ul className="note-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}
