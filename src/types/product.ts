export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: "Outerwear" | "Footwear" | "Accessories";
  shortDescription: string;
  description: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}
