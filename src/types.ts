export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  thumbnails: string[];
  category: 'Classic Cakes' | 'Cupcakes' | 'Macarons' | 'Pastries' | 'Brownies' | 'Celebration';
  occasion: 'Birthday' | 'Wedding' | 'Anniversary' | 'Thank You' | 'General';
  flavor: 'Valrhona Chocolate' | 'Madagascar Vanilla' | 'Wild Strawberry' | 'Salted Caramel' | 'Lemon Poppyseed';
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  initials: string;
}

export interface CartItem {
  id: string; // Unique instance id for matching exact configuration (product + options)
  product: Product;
  quantity: number;
  weight: string;
  frosting: string;
  deliveryDate: string;
}

export interface CustomCakeOrder {
  id: string;
  flavor: string;
  size: string;
  deliveryDate: string;
  referenceImageName?: string;
  referenceImageData?: string; // base64 string
  notes?: string;
}
