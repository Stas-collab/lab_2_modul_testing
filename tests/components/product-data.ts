/** Дані товару, зчитані з інтерфейсу (на сторінці каталогу або деталей). */
export interface ProductData {
  name: string;
  description: string;
  price: number;
}

export function parsePrice(text: string): number {
  return Number(text.replace('$', '').trim());
}
