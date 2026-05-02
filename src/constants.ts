export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  unit: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  color: string;
}

export const CATEGORIES: Category[] = [
  { id: 'vegetables', name: 'Vegetables', icon: 'Leaf', image: 'https://images.unsplash.com/photo-1566385101042-1a000c126ec7?auto=format&fit=crop&q=80&w=400', color: '#E8F5E9' },
  { id: 'fruits', name: 'Fruits', icon: 'Apple', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=400', color: '#FFF3E0' },
  { id: 'sweets', name: 'Sweets', icon: 'Candy', image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?auto=format&fit=crop&q=80&w=400', color: '#FCE4EC' },
  { id: 'drinks', name: 'Drinks', icon: 'CupSoda', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400', color: '#E3F2FD' },
  { id: 'baby-care', name: 'Baby Care', icon: 'Baby', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=400', color: '#F3E5F5' },
  { id: 'fresh-meat', name: 'Fresh Meat', icon: 'Beef', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&q=80&w=400', color: '#FFEBEE' },
  { id: 'home-care', name: 'Home Care', icon: 'Home', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400', color: '#E0F2F1' },
];

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Fresh Tomato', price: 1.5, category: 'vegetables', unit: 'kg', image: 'https://images.unsplash.com/photo-1546473427-e1e35d012743?auto=format&fit=crop&q=80&w=400' },
  { id: '2', name: 'Red Apple', price: 2.0, category: 'fruits', unit: 'kg', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6bcd6?auto=format&fit=crop&q=80&w=400' },
  { id: '3', name: 'Milk Carton', price: 1.2, category: 'drinks', unit: '1L', image: 'https://images.unsplash.com/photo-1563636619-e9107da5a76a?auto=format&fit=crop&q=80&w=400' },
  { id: '4', name: 'Chocolate Bar', price: 0.8, category: 'sweets', unit: 'pcs', image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=400' },
  { id: '5', name: 'Baby Diapers', price: 12.0, category: 'baby-care', unit: 'pack', image: 'https://images.unsplash.com/photo-1544126592-807daa2b56fd?auto=format&fit=crop&q=80&w=400' },
  { id: '6', name: 'Beef Steak', price: 8.5, category: 'fresh-meat', unit: 'kg', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400' },
  { id: '7', name: 'Laundry Detergent', price: 5.5, category: 'home-care', unit: '1.5L', image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&q=80&w=400' },
  { id: '8', name: 'Bananas', price: 1.0, category: 'fruits', unit: 'kg', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&q=80&w=400' },
];
