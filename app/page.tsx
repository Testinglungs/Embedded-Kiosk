"use client"

import { useState } from "react"
import MenuCategories from "@/components/menu-categories"
import MenuItems from "@/components/menu-items"
import OrderSummary from "@/components/order-summary"
import Header from "@/components/header"
import Receipt from "@/components/receipt"
import IdleScreen from "@/components/idle-screen"

export default function Home() {
  const [isActive, setIsActive] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("burgers")
  const [cartItems, setCartItems] = useState<Array<{ id: string; name: string; price: number; quantity: number }>>([])
  const [completedOrder, setCompletedOrder] = useState<{
    ticketNumber: string
    items: typeof cartItems
    total: number
  } | null>(null)

  const handleAddToCart = (item: { id: string; name: string; price: number }) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== itemId))
  }

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(itemId)
    } else {
      setCartItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, quantity } : i)))
    }
  }

  const handleCompleteOrder = () => {
    const ticketNumber = `TKT-${Date.now().toString().slice(-6)}`
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    setCompletedOrder({ ticketNumber, items: cartItems, total })
  }

  const handleNewOrder = () => {
    setCompletedOrder(null)
    setCartItems([])
    setSelectedCategory("burgers")
    setIsActive(false)
  }

  if (!isActive) {
    return <IdleScreen onStart={() => setIsActive(true)} />
  }

  if (completedOrder) {
    return <Receipt order={completedOrder} onNewOrder={handleNewOrder} />
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="flex flex-col lg:flex-row gap-6 p-6 max-w-7xl mx-auto">
        <div className="flex-1">
          <MenuCategories selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
          <MenuItems category={selectedCategory} onAddToCart={handleAddToCart} />
        </div>
        <div className="lg:w-96">
          <OrderSummary
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemove={handleRemoveFromCart}
            onCompleteOrder={handleCompleteOrder}
          />
        </div>
      </div>
    </main>
  )
}
