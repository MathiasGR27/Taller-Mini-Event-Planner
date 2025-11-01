import { useMemo, useState } from "react";
import type { Category, EventItem, Tag } from "../types";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import Select from "react-select";

const CATEGORIES: Category[] = ["Conferencia", "Taller", "Networking"];
const TAGS: Tag[] = ["Online", "Presencial", "Gratuito", "Pago"];

interface EventListProps {
    items: EventItem[];
    onDelete: (id: string) => void;
    onEdit: (event: EventItem) => void;
}

// **export nombrado**
export function EventList({ items, onDelete, onEdit }: EventListProps) {
    const [q, setQ] = useState("");
    const [category, setCategory] = useState<string>("all");
    const [tag, setTag] = useState<string>("all");
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");

    const categoryOptions = [{ value: "all", label: "Todas" }, ...CATEGORIES.map(c => ({ value: c, label: c }))];
    const tagOptions = [{ value: "all", label: "Todos" }, ...TAGS.map(t => ({ value: t, label: t }))];

    const filtered = useMemo(() => items.filter(e => {
        const matchQ = q ? e.title.toLowerCase().includes(q.toLowerCase()) : true;
        const matchCat = category !== "all" ? e.category === category : true;
        const matchTag = tag !== "all" ? e.tags.includes(tag as Tag) : true;
        const matchFrom = from ? e.date >= from : true;
        const matchTo = to ? e.date <= to : true;
        return matchQ && matchCat && matchTag && matchFrom && matchTo;
    }), [items, q, category, tag, from, to]);

    return (
        <section className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Eventos ({filtered.length})</h2>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-5">
                <div className="flex flex-col">
                    <label className="text-gray-300 mb-1">Buscar</label>
                    <Input placeholder="Buscar..." value={q} onChange={e => setQ(e.target.value)} className="bg-gray-700 text-white placeholder:text-gray-300 border-gray-600 rounded-lg px-3 py-2" />
                </div>

                <div className="flex flex-col">
                    <label className="text-gray-300 mb-1">Categoría</label>
                    <Select
                        options={categoryOptions}
                        value={categoryOptions.find(c => c.value === category)}
                        onChange={s => setCategory(s?.value || "all")}
                        menuPlacement="top"
                        className="text-white"
                        classNamePrefix="react-select"
                        theme={(theme) => ({
                            ...theme,
                            borderRadius: 8,
                            colors: {
                                ...theme.colors,
                                primary25: "#374151",
                                primary: "#10B981",
                                neutral0: "#1F2937",
                                neutral80: "white",
                                neutral20: "#4B5563",
                            },
                        })} /></div>

                <div className="flex flex-col">
                    <label className="text-gray-300 mb-1">Tag</label>
                    <Select
                        options={tagOptions}
                        value={tagOptions.find(t => t.value === tag)}
                        onChange={s => setTag(s?.value || "all")}
                        menuPlacement="top"
                        className="text-white"
                        classNamePrefix="react-select"
                        theme={(theme) => ({
                            ...theme,
                            borderRadius: 8,
                            colors: {
                                ...theme.colors,
                                primary25: "#374151",
                                primary: "#10B981",
                                neutral0: "#1F2937",
                                neutral80: "white",
                                neutral20: "#4B5563",
                            },
                        })}
                    /></div>

                <div className="flex flex-col">
                    <label className="text-gray-300 mb-1">Fecha desde</label>
                    <Input type="date" value={from} onChange={e => setFrom(e.target.value)} className="bg-gray-700 text-white placeholder:text-gray-300 border-gray-600 rounded-lg px-3 py-2" />
                </div>

                <div className="flex flex-col">
                    <label className="text-gray-300 mb-1">Fecha hasta</label>
                    <Input type="date" value={to} onChange={e => setTo(e.target.value)} className="bg-gray-700 text-white placeholder:text-gray-300 border-gray-600 rounded-lg px-3 py-2" />
                </div>
            </div>

            <ul className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-4">
                {filtered.map(e => (
                    <li key={e.id}>
                        <Card className={`overflow-hidden rounded-3xl shadow-2xl transition-transform hover:scale-105 
              ${e.featured ? "border-2 border-emerald-400" : "border border-gray-700"} 
              bg-gray-800 text-white`}>
                            <img src={e.imageUrl} alt={e.title} className="w-full h-56 object-cover" />
                            <div className="p-4 space-y-2">
                                <h3 className="text-lg font-bold">{e.title}</h3>
                                <p className="text-sm text-gray-300"><strong>{e.date}</strong> · {e.category}</p>
                                <p className="text-sm text-gray-400">{e.tags.join(" · ")}</p>
                                <div className="flex gap-3 mt-4">
                                    <Button className="flex-1 bg-red-500 text-white hover:bg-red-600" onClick={() => onDelete(e.id)}>Eliminar</Button>
                                    <Button className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700" onClick={() => onEdit(e)}>Editar</Button>
                                </div>

                            </div>
                        </Card>
                    </li>
                ))}
            </ul>
        </section>
    );
}
