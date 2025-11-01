import { useEffect, useState } from "react";
import { EventForm } from "./components/EventForm";
import { EventList } from "./components/EventList";
import { loadEvents, saveEvents } from "./storage";
import type { EventItem } from "./types";

export default function App() {
  const [events, setEvents] = useState<EventItem[]>(loadEvents());
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    saveEvents(events);
  }, [events]);

  const handleAdd = (ev: EventItem) => {
    if (editingEvent) {
      // Actualizar evento existente
      setEvents(prev =>
        prev.map(e => (e.id === editingEvent.id ? { ...ev, id: editingEvent.id } : e))
      );
      setEditingEvent(null);
    } else {
      // Agregar nuevo
      setEvents(prev => [ev, ...prev]);
    }
  };

  const handleDelete = (id: string) => setEvents(prev => prev.filter(e => e.id !== id));

  const handleEdit = (event: EventItem) => setEditingEvent(event);

  return (
    <main className="min-h-screen bg-gray-900 p-6 text-gray-100">
      <header className="mb-6 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">Mini Event Planner</h1>
        <p className="text-gray-300 mt-2">Administra tus eventos de manera rápida y visual</p>
      </header>

      <div className="flex justify-center mb-8">
        <div className="w-full max-w-md">
          <EventForm onAdd={handleAdd} editingEvent={editingEvent} />
        </div>
      </div>

      <EventList items={events} onDelete={handleDelete} onEdit={handleEdit} />
    </main>
  );
}
