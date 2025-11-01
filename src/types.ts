export type Category = "Conferencia" | "Taller" | "Networking";
export type Tag = "Online" | "Presencial" | "Gratuito" | "Pago";

export interface EventItem {
  id: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  category: Category;
  featured: boolean;
  tags: Tag[];
  imageUrl: string;
}