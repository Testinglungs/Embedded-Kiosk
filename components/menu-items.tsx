import MenuItem from "./menu-item"

interface MenuItemsProps {
  category: string
  onAddToCart: (item: { id: string; name: string; price: number }) => void
}

const menuData: Record<
  string,
  Array<{ id: string; name: string; description: string; price: number; image: string }>
> = {
  burgers: [
    {
      id: "b1",
      name: "Classic Burger",
      description: "Juicy beef patty with lettuce and tomato",
      price: 89,
      image: "/classic-burger-with-lettuce-tomato.jpg",
    },
    {
      id: "b2",
      name: "Cheese Burger",
      description: "Double cheese with caramelized onions",
      price: 99,
      image: "/double-cheese-burger-with-onions.jpg",
    },
    {
      id: "b3",
      name: "Bacon Burger",
      description: "Crispy bacon with cheddar cheese",
      price: 109,
      image: "/bacon-cheeseburger-crispy.jpg",
    },
    {
      id: "b4",
      name: "Deluxe Burger",
      description: "All the toppings - bacon, cheese, egg",
      price: 129,
      image: "/deluxe-burger-with-bacon-cheese-egg.jpg",
    },
  ],
  sandwiches: [
    {
      id: "s1",
      name: "Fried Chicken Sandwich",
      description: "Crispy fried chicken breast",
      price: 79,
      image: "/crispy-fried-chicken-sandwich.jpg",
    },
    {
      id: "s2",
      name: "Fish Sandwich",
      description: "Battered fish with tartar sauce",
      price: 89,
      image: "/fish-sandwich-with-tartar-sauce.jpg",
    },
    {
      id: "s3",
      name: "Veggie Sandwich",
      description: "Fresh vegetables and hummus",
      price: 75,
      image: "/fresh-veggie-sandwich-hummus.jpg",
    },
    {
      id: "s4",
      name: "Spicy Chicken Sandwich",
      description: "Crispy chicken with spicy mayo",
      price: 99,
      image: "/turkey-club-sandwich-bacon-avocado.jpg",
    },
  ],
  sides: [
    {
      id: "sd1",
      name: "French Fries",
      description: "Crispy golden fries",
      price: 35,
      image: "/crispy-golden-french-fries.jpg",
    },
    {
      id: "sd2",
      name: "Onion Rings",
      description: "Battered and fried onion rings",
      price: 45,
      image: "/battered-fried-onion-rings.jpg",
    },
    {
      id: "sd3",
      name: "Chicken Tenders",
      description: "3 pieces of crispy chicken tenders",
      price: 65,
      image: "/crispy-chicken-tenders.jpg",
    },
    {
      id: "sd4",
      name: "Mozzarella Sticks",
      description: "6 pieces of fried mozzarella",
      price: 55,
      image: "/fried-mozzarella-sticks.jpg",
    },
  ],
  drinks: [
    {
      id: "d1",
      name: "Soft Drink",
      description: "Choice of cola, sprite, or lemonade",
      price: 25,
      image: "/refreshing-soft-drink-cola.jpg",
    },
    {
      id: "d2",
      name: "Iced Tea",
      description: "Fresh brewed iced tea",
      price: 25,
      image: "/fresh-iced-tea-with-lemon.jpg",
    },
    {
      id: "d3",
      name: "Milkshake",
      description: "Vanilla, chocolate, or strawberry",
      price: 49,
      image: "/thick-creamy-milkshake.jpg",
    },
    {
      id: "d4",
      name: "Coffee",
      description: "Hot or iced coffee",
      price: 30,
      image: "/steaming-coffee-cup.png",
    },
  ],
  desserts: [
    {
      id: "ds1",
      name: "Apple Pie",
      description: "Warm apple pie with vanilla ice cream",
      price: 49,
      image: "/classic-apple-pie.png",
    },
    {
      id: "ds2",
      name: "Chocolate Cake",
      description: "Rich chocolate layer cake",
      price: 59,
      image: "/decadent-chocolate-cake.png",
    },
    {
      id: "ds3",
      name: "Ice Cream",
      description: "Vanilla, chocolate, or strawberry",
      price: 39,
      image: "/scoops-of-ice-cream.jpg",
    },
    {
      id: "ds4",
      name: "Brownie",
      description: "Fudgy chocolate brownie",
      price: 35,
      image: "/chocolate-brownie.png",
    },
  ],
}

export default function MenuItems({ category, onAddToCart }: MenuItemsProps) {
  const items = menuData[category] || []

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Menu Items</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  )
}
