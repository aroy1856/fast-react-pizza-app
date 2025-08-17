import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchOrder() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!query) return;
    void navigate(`/order/${query}`);
    setQuery('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search order #"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
        }}
        className="w-28 rounded-full px-4 py-2 text-sm transition-all duration-500 placeholder:text-stone-400 focus:w-72 focus:outline-none focus:ring focus:ring-yellow-400/50 sm:w-52"
      />
    </form>
  );
}
