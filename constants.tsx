
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'অ্যালোভেরা ফ্রেশ জেল',
    price: 450,
    description: 'সম্পূর্ণ প্রাকৃতিক এবং বিশুদ্ধ অ্যালোভেরা নির্যাস যা ত্বকের যত্নে অসাধারণ।',
    image: 'https://images.unsplash.com/photo-1563170351-be59c882bc4a?auto=format&fit=crop&w=800&q=80',
    category: 'Skin Care'
  },
  {
    id: '2',
    name: 'অর্গানিক নিম তেল',
    price: 320,
    description: 'চুলের স্বাস্থ্য রক্ষায় এবং খুশকি দূর করতে প্রাচীন আয়ুর্বেদিক সমাধান।',
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=800&q=80',
    category: 'Hair Care'
  },
  {
    id: '3',
    name: 'রোজ ওয়াটার টোনার',
    price: 280,
    description: 'তাজা গোলাপের পাপড়ি থেকে তৈরি যা ত্বকে আনে সজীবতা।',
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80',
    category: 'Beauty'
  },
  {
    id: '4',
    name: 'প্রাকৃতিক শিয়া বাটার',
    price: 650,
    description: 'শুষ্ক ত্বকের গভীর ময়েশ্চারাইজিংয়ের জন্য আদর্শ প্রাকৃতিক মাখন।',
    image: 'https://images.unsplash.com/photo-1547793549-7038dd59b5cf?auto=format&fit=crop&w=800&q=80',
    category: 'Body Care'
  }
];

export const CATEGORIES = ['Skin Care', 'Hair Care', 'Body Care', 'Beauty', 'Health'];
export const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=800&auto=format&fit=crop';
