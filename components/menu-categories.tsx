"use client"

interface MenuCategoriesProps {
  selectedCategory: string
  onSelectCategory: (category: string) => void
}

const categories = [
  { id: "burgers", label: "Burgers", icon: "🍔" },
  { id: "sandwiches", label: "Sandwiches", icon: "🥪" },
  { id: "sides", label: "Sides", icon: "🍟" },
  { id: "drinks", label: "Drinks", icon: "🥤" },
  { id: "desserts", label: "Desserts", icon: "🍰" },
]

export default function MenuCategories({ selectedCategory, onSelectCategory }: MenuCategoriesProps) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-foreground mb-4">Categories</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`p-4 rounded-lg font-semibold transition-all text-center ${
              selectedCategory === category.id
                ? "bg-accent text-accent-foreground shadow-lg scale-105"
                : "bg-card text-card-foreground hover:bg-muted"
            }`}
          >
            <div className="text-3xl mb-2">{category.icon}</div>
            <div className="text-sm">{category.label}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
