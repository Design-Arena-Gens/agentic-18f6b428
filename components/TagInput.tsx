'use client';

import { FormEvent, KeyboardEvent, useState } from 'react';

interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
}

export default function TagInput({ value, onChange }: TagInputProps) {
  const [input, setInput] = useState('');

  const addTag = (tag: string) => {
    const normalized = tag.trim().toLowerCase();
    if (!normalized || value.includes(normalized)) return;
    onChange([...value, normalized]);
    setInput('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    addTag(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      addTag(input);
    } else if (event.key === 'Backspace' && input.length === 0 && value.length > 0) {
      onChange(value.slice(0, value.length - 1));
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add tag and press enter"
          className="flex-1 rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:border-primary-400 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-primary-500 px-3 py-2 text-sm font-medium text-white hover:bg-primary-400"
        >
          Add
        </button>
      </form>
      <div className="mt-2 flex flex-wrap gap-2">
        {value.map((tag) => (
          <button
            type="button"
            key={tag}
            onClick={() => onChange(value.filter((item) => item !== tag))}
            className="group flex items-center gap-2 rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
          >
            #{tag}
            <span className="text-slate-500 group-hover:text-danger">×</span>
          </button>
        ))}
      </div>
    </div>
  );
}
