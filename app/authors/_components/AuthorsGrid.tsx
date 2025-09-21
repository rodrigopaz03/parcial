'use client';

import { useEffect, useState } from "react";
import { Author } from "../model/Author.interface";

export const AuthorsGrid = () => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editBirth, setEditBirth] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editImage, setEditImage] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);

  useEffect(() => {
    getAuthors();
  }, []);

  const getAuthors = async () => {
    const response = await fetch('/api/authors', { cache: 'no-store' });
    const authors = await response.json();
    setAuthors(authors);
  };

  const startEdit = (a: Author) => {
    setEditingId(a.id);
    setEditName(a.name);
    setEditBirth(a.birthDate);
    setEditDescription(a.description ?? "");
    setEditImage(a.image ?? "");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
    setEditBirth("");
    setEditDescription("");
    setEditImage("");
  };

  const saveEdit = async (id: number) => {
    try {
      setBusyId(id);
      const res = await fetch(`/api/authors/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editName,
          birthDate: editBirth,
          description: editDescription,
          image: editImage,
        }),
      });
      if (!res.ok) throw new Error('No se pudo actualizar');
      const updated: Author = await res.json();
      setAuthors(prev => prev.map(a => (a.id === id ? { ...a, ...updated } : a)));
      cancelEdit();
    } catch (e) {
      alert((e as Error).message);
    } finally {
      setBusyId(null);
    }
  };

  const removeAuthor = async (id: number) => {
    if (!confirm('¿Eliminar este autor?')) return;
    try {
      const res = await fetch(`/api/authors/${id}`, { method: 'DELETE' });
      if (res.status === 204 || res.ok) {
        setAuthors(prev => prev.filter(a => a.id !== id));
        return;
      }
      const txt = await res.text();
      alert(txt || `No se pudo eliminar (HTTP ${res.status})`);
    } catch (e) {
      alert((e as Error).message);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {authors.map(author => (
          <div key={author.id} className="border rounded p-3">
            {editingId === author.id ? (
              <>
                <input
                  className="border w-full p-1 mb-2"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Nombre"
                />
                <input
                  type="date"
                  className="border w-full p-1 mb-2"
                  value={editBirth}
                  onChange={(e) => setEditBirth(e.target.value)}
                />
                <textarea
                  className="border w-full p-1 mb-2"
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  placeholder="Descripción"
                />
                <input
                  className="border w-full p-1 mb-2"
                  value={editImage}
                  onChange={(e) => setEditImage(e.target.value)}
                  placeholder="URL de imagen"
                />
                {editImage && (
                  <img
                    src={editImage}
                    alt="preview"
                    className="w-20 h-20 object-cover rounded mb-2"
                  />
                )}
                <div className="flex gap-2">
                  <button
                    onClick={() => saveEdit(author.id)}
                    disabled={busyId === author.id}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    {busyId === author.id ? 'Guardando…' : 'Guardar'}
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="bg-gray-300 px-3 py-1 rounded"
                  >
                    Cancelar
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start gap-3">
                  {author.image ? (
                    <img
                      src={author.image}
                      alt={author.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-200 rounded" />
                  )}
                  <div>
                    <h1 className="font-semibold">
                      {author.name} - {author.birthDate}
                    </h1>
                    {author.description && (
                      <p className="text-sm text-gray-700 mt-1 line-clamp-3">
                        {author.description}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => startEdit(author)}
                    className="bg-yellow-400 text-black px-3 py-1 rounded"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => removeAuthor(author.id)}
                    disabled={busyId === author.id}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    {busyId === author.id ? 'Eliminando…' : 'Eliminar'}
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
