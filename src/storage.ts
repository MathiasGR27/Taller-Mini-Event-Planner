import { EventItem } from "./types";

const KEY = "events:v1";

export const loadEvents = (): EventItem[] => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as EventItem[]) : [];
  } catch (error) {
    console.error("Error al cargar eventos:", error);
    return [];
  }
};

export const saveEvents = (events: EventItem[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(events));
  } catch (error) {
    console.error("Error al guardar eventos:", error);
  }
};
