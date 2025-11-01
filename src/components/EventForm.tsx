import { useForm, SubmitHandler } from "react-hook-form";
import { useEffect } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Category, EventItem, Tag } from "../types";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

// Schema de validación
const schema = z.object({
  title: z.string().min(3, "Mínimo 3 caracteres"),
  date: z.string().min(1, "Seleccione una fecha"),
  category: z.enum(["Conferencia", "Taller", "Networking"]),
  featured: z.boolean().default(false),
  tags: z.array(z.enum(["Online", "Presencial", "Gratuito", "Pago"])).min(1, "Seleccione al menos un tag"),
  imageUrl: z.string().url("Ingrese una URL válida (https://...)"),
});

type FormData = z.infer<typeof schema>;

const ALL_TAGS: Tag[] = ["Online", "Presencial", "Gratuito", "Pago"];
const CATEGORIES: Category[] = ["Conferencia", "Taller", "Networking"];

interface EventFormProps {
  onAdd: (e: EventItem) => void;
  editingEvent?: EventItem | null;
}



// **export nombrado**
export function EventForm({ onAdd, editingEvent }: EventFormProps) {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: editingEvent || {
      title: "",
      date: "",
      category: "" as Category,
      tags: [] as Tag[],
      featured: false,
      imageUrl: "",
    },
    mode: "onChange",
  });

  const { reset } = form;

  useEffect(() => {
    if (editingEvent) {
      reset({
        title: editingEvent.title ?? "",
        date: editingEvent.date ?? "",
        category: (editingEvent.category as Category) ?? "",
        tags: (editingEvent.tags as Tag[]) ?? [],
        featured: editingEvent.featured ?? false,
        imageUrl: editingEvent.imageUrl ?? "",
      });
    } else {
      reset({
        title: "",
        date: "",
        category: "" as Category,
        tags: [] as Tag[],
        featured: false,
        imageUrl: "",
      });
    }
  }, [editingEvent, reset]);

  const onSubmit: SubmitHandler<FormData> = (data) => {
    const newEvent: EventItem = {
      id: editingEvent ? editingEvent.id : crypto.randomUUID(),
      ...data,
    };
    onAdd(newEvent);
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 p-6 bg-gray-800 rounded-3xl shadow-2xl border border-gray-700">
        <h2 className="text-2xl font-bold text-white text-center">{editingEvent ? "Editar Evento" : "Nuevo Evento"}</h2>

        {/* Título */}
        <FormField control={form.control} name="title" render={({ field }) => (
          <FormItem>
            <FormLabel className="text-gray-300">Título</FormLabel>
            <FormControl>
              <Input placeholder="Nombre del evento" {...field} className="bg-gray-700 text-white border-gray-600" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )} />

        {/* Fecha */}
        <FormField control={form.control} name="date" render={({ field }) => (
          <FormItem>
            <FormLabel className="text-gray-300">Fecha</FormLabel>
            <FormControl>
              <Input type="date" {...field} className="bg-gray-700 text-white border-gray-600" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )} />

        {/* Categoría */}
        <FormField control={form.control} name="category" render={({ field }) => (
          <FormItem>
            <FormLabel className="text-gray-300">Categoría</FormLabel>
            <FormControl>
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className="bg-gray-700 text-white border border-gray-600 rounded-lg px-3 py-2">
                  <SelectValue placeholder="Seleccione categoría" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 text-white rounded-lg">
                  {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage />
          </FormItem>
        )} />

        {/* Tags */}
        <div className="space-y-2">
          <label className="text-gray-300 font-medium">Tags</label>
          <div className="flex flex-wrap gap-2">
            {ALL_TAGS.map(tag => (
              <FormField key={tag} control={form.control} name="tags" render={({ field }) => {
                const checked = field.value?.includes(tag) ?? false;
                return (
                  <FormItem className="flex items-center space-x-1">
                    <FormControl>
                      <Checkbox checked={checked} onCheckedChange={(v) => {
                        const curr = field.value ?? [];
                        const next = v ? [...curr, tag] : curr.filter(t => t !== tag);
                        field.onChange(next);
                      }} />
                    </FormControl>
                    <FormLabel className="text-gray-300">{tag}</FormLabel>
                  </FormItem>
                );
              }} />
            ))}
          </div>
        </div>

        {/* Imagen */}
        <FormField control={form.control} name="imageUrl" render={({ field }) => (
          <FormItem>
            <FormLabel className="text-gray-300">Imagen (URL)</FormLabel>
            <FormControl>
              <Input placeholder="https://..." {...field} className="bg-gray-700 text-white border-gray-600" />
            </FormControl>
          </FormItem>
        )} />

        {/* Destacado */}
        <FormField control={form.control} name="featured" render={({ field }) => (
          <FormItem className="flex items-center space-x-2">
            <FormControl>
              <Checkbox checked={field.value} onCheckedChange={field.onChange} />
            </FormControl>
            <FormLabel className="text-gray-300 font-normal">Destacado</FormLabel>
          </FormItem>
        )} />

        <div className="flex gap-3 mt-4">
          <Button type="submit" className="flex-1 bg-emerald-500 text-white hover:bg-emerald-600">{editingEvent ? "Guardar cambios" : "Agregar"}</Button>
          <Button type="button" variant="secondary" className="flex-1 bg-gray-600 text-white hover:bg-gray-700" onClick={() => form.reset()}>Limpiar</Button>
        </div>
      </form>
    </Form>
  );
}
