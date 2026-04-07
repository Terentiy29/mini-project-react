import type { ChangeEvent, FormEvent } from 'react';

interface NoteFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export function NoteForm({ value, onChange, onSubmit }: NoteFormProps) {
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Введите новую заметку..."
        value={value}
        onChange={handleInputChange}
      />
      <button type="submit">Добавить</button>
    </form>
  );
}
