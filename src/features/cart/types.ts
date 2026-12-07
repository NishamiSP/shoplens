// A line in the cart. Kept separate from Product so the cart
// only stores what it needs to display and total.
export interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}
