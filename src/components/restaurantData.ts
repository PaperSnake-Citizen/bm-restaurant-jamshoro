// Everything that changes per restaurant lives here (plus siteConfig.ts for the name and WhatsApp number).
// Menu prices are text so you can write "400 / 800 / 1400". Add `note: "S / M / L"` to label the sizes.
// If the cart ever guesses an item's sizes/flavours wrong, add `variants` or `choices` to that item.

import { ScrollText, Flame, Pizza, Drumstick, CupSoda, UtensilsCrossed } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { MenuItem } from './menuParser';

export interface MenuCategory {
  name: string;
  icon: LucideIcon;
  items: MenuItem[];
}

export interface Deal {
  id: number;
  price: number;
  items: string;
  highlight?: boolean;
  label?: string;
}

export const menu: MenuCategory[] = [
  {
    name: 'Chicken Rolls',
    icon: ScrollText,
    items: [
      { name: 'Chicken Chatni Roll', price: '220' }, { name: 'Chicken Ketchup Roll', price: '220' },
      { name: 'Chicken Spicy Roll', price: '220' }, { name: 'Chicken Mayo Roll', price: '250' },
      { name: 'Chicken Garlic Mayo Roll', price: '250' }, { name: 'Chicken Cheese Roll', price: '250' },
      { name: 'Chicken Bar B Q Sauce Roll', price: '250' }, { name: 'Chicken Malai Boti Roll', price: '250' },
      { name: 'Chicken Reshmi Kabab Roll', price: '250' }, { name: 'Chicken Broast Roll', price: '250' },
      { name: 'Vegetable Chatni Roll', price: '150' }, { name: 'Vegetable Mayo Roll', price: '200' },
      { name: 'Vegetable Cheese Mayo Roll', price: '250' },
    ],
  },
  {
    name: 'Pizza & Sides',
    icon: Pizza,
    items: [
      { name: 'Chicken Tikka / Fajita / Bar B Q', price: '400 / 800 / 1400', note: 'S / M / L' },
      { name: 'Bone Fire / Behari Kabab', price: '400 / 1000 / 1500' },
      { name: 'Mughli Chicken / Cheese Lover', price: '400 / 1000 / 1500' },
      { name: 'Crown / Supreme / Extreme', price: '1000 / 1500', note: 'M / L Only' },
      { name: 'Mexican Sandwich / Tako', price: '500' },
      { name: 'Spin Roll (4pc)', price: '250' }, { name: 'Pasta', price: '350' }, { name: 'Pizza Fries', price: '350' },
    ],
  },
  {
    name: 'BBQ & Fast Food',
    icon: Drumstick,
    items: [
      { name: 'Chicken Boti Plate', price: '500' }, { name: 'Chicken Green Boti Plate', price: '600' },
      { name: 'Chicken Malai Boti Plate', price: '600' }, { name: 'Chicken Tikka (L/C)', price: '380' },
      { name: 'Chicken Malai Tikka', price: '450' }, { name: 'Chicken Green Tikka', price: '450' },
      { name: 'Chicken Reshmi Kabab (Plate)', price: '600' }, { name: 'Chicken Gola Kabab (Plate)', price: '700' },
      { name: 'Chicken Zinger / Cheese Zinger', price: '400 / 450' },
      { name: 'Chicken Burger / Cheese Burger', price: '350 / 400' },
      { name: 'Chicken Broast Quarter', price: '500' },
      { name: 'Club Sandwich / Cheese Club', price: '500 / 600' },
    ],
  },
  {
    name: 'Handi & Karhai',
    icon: Flame,
    items: [
      { name: 'Chicken Red / White / Paneer', price: '1200 / 2100', note: 'Half / Full' },
      { name: 'Chicken Kofta / Achari / Makhni', price: '1200 / 2100' },
      { name: 'Chicken Handi Biryani', price: '800 / 1500' },
      { name: 'Makhni Daal Handi', price: '650 / 1200' },
      { name: 'Chicken Karhai (Red/White/Green)', price: '1000 / 2000' },
      { name: 'Chicken Karhai (Balochi/Achari)', price: '1000 / 2000' },
      { name: 'Mutton Karhai (White/Red/Achari)', price: '1800 / 3500' },
    ],
  },
  {
    name: 'Juices & Shakes',
    icon: CupSoda,
    items: [
      { name: 'Pineapple / Pomegranate', price: '300' },
      { name: 'Banana / Cheeku / Papeeta / Mango', price: '150' },
      { name: 'Falsa / Apple / Grape Fruit / Anaar', price: '200' },
      { name: 'Peach / Grapes / Red Grapes', price: '200' },
      { name: 'Dates + Injeer Shake', price: '200' },
      { name: 'Fresh Lime / Buddy Pack', price: '70' },
      { name: 'Cold Drink (1 Ltr / 1.5 Ltr)', price: '150 / 200' },
    ],
  },
  {
    name: 'Breakfast & Extras',
    icon: UtensilsCrossed,
    items: [
      { name: 'Paratha / Puri', price: '60 / 50' },
      { name: 'Egg Omlet / Half Fry', price: '80 / 70' },
      { name: 'Chola (Half) / Yoghurt', price: '120 / 100' },
      { name: 'Special Tea / Lassi', price: '90 / 100' },
      { name: 'Aloo Paratha / Aloo Cheese', price: '250 / 300' },
      { name: 'Biryani (Single/Double/1KG)', price: '200 / 250 / 500' },
      { name: 'Raita / Ketchup', price: '50 / 100' },
      { name: 'Custard / Kheer Mix', price: '100' },
    ],
  },
];

export const deals: Deal[] = [
  { id: 1, price: 1800, items: '1 Chicken Tikka, 2 Chicken Roll, 1 Plate Reshmi Kabab, 5 Plain Paratha, 1.5 Ltr Cold Drink' },
  { id: 2, price: 1000, items: 'Chicken Tikka, 2 Chicken Roll, 2 Plain Paratha, 1 Ltr Cold Drink' },
  { id: 3, price: 800, items: '1 Chicken Tikka, 2 Chicken Roll, Buddy Pack Drink' },
  { id: 4, price: 1400, items: '2 Zinger Burger, 1 Qtr Broast, 1 Ltr Cold Drink', highlight: true, label: 'Customer Favorite' },
  { id: 5, price: 2500, items: 'Full Chicken Handi, 15 Chapati, 1.5 Ltr Cold Drink', highlight: true, label: 'Family Feast' },
  { id: 6, price: 1500, items: 'Half Chicken Handi, 10 Chapati, 1 Ltr Cold Drink' },
  { id: 7, price: 1250, items: '3 Small Pizza (Any Flavor), 1 Ltr Cold Drink', highlight: true, label: 'Pizza Party' },
];
