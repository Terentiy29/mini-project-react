import { useMemo, useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { NoteForm } from './components/NoteForm';
import { NoteList } from './components/NoteList';
import type { FilterType, Note } from './types';

const initialNotes: Note[] = [
  { id: crypto.randomUUID(), title: 'Подготовить мини-проект', completed: false },
  { id: crypto.randomUUID(), title: 'Разбить интерфейс на компоненты', completed: true },
];

function App() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [newNote, setNewNote] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [query, setQuery] = useState('');

  const addNote = () => {
    const trimmed = newNote.trim();
    if (!trimmed) return;

    setNotes((prev) => [
      { id: crypto.randomUUID(), title: trimmed, completed: false },
      ...prev,
    ]);
    setNewNote('');
  };

  const toggleNote = (id: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, completed: !note.completed } : note,
      ),
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const updateNote = (id: string, title: string) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, title } : note)),
    );
  };

  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        if (filter === 'active') return !note.completed;
        if (filter === 'completed') return note.completed;
        return true;
      })
      .filter((note) =>
        note.title.toLowerCase().includes(query.trim().toLowerCase()),
      );
  }, [notes, filter, query]);

  const completedCount = notes.filter((note) => note.completed).length;

  return (
    <main className="container">
      <h1>Мини-проект: Заметки</h1>
      <p className="subtitle">
        Всего: {notes.length} | Выполнено: {completedCount}
      </p>

      <NoteForm value={newNote} onChange={setNewNote} onSubmit={addNote} />

      <FilterBar
        filter={filter}
        query={query}
        onFilterChange={setFilter}
        onQueryChange={setQuery}
      />

      <NoteList
        notes={filteredNotes}
        onToggle={toggleNote}
        onDelete={deleteNote}
        onUpdate={updateNote}
      />
    </main>
  );
}

export default App;
