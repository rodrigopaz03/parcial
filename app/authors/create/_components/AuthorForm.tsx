'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthorForm() {
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/authors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, birthDate, description, image }),
      });
      if (!res.ok) throw new Error(await res.text());


      router.push("/authors");
      router.refresh();
    } catch (err: any) {
      setError(err?.message || "No se pudo crear el autor");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-xl">
      <div>
        <label className="block font-medium">Nombre</label>
        <input className="w-full p-2 border rounded"
               value={name} onChange={e=>setName(e.target.value)} required />
      </div>

      <div>
        <label className="block font-medium">Fecha de nacimiento</label>
        <input type="date" className="w-full p-2 border rounded"
               value={birthDate} onChange={e=>setBirthDate(e.target.value)} required />
      </div>

      <div>
        <label className="block font-medium">Descripción</label>
        <textarea className="w-full p-2 border rounded"
                  value={description} onChange={e=>setDescription(e.target.value)} required />
      </div>

      <div>
        <label className="block font-medium">Imagen (URL)</label>
        <input className="w-full p-2 border rounded"
               placeholder="https://..."
               value={image} onChange={e=>setImage(e.target.value)} required />
        {image && <img src={image} alt="preview" className="mt-2 w-20 h-20 object-cover rounded" />}
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <button disabled={submitting}
              className="bg-blue-600 text-white font-bold py-2 px-6 rounded hover:bg-blue-700 disabled:bg-gray-300">
        {submitting ? "Guardando..." : "Crear Autor"}
      </button>
    </form>
  );
}
