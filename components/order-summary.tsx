"use client"

import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

interface OrderSummaryProps {
  cartItems: Array<{ id: string; name: string; price: number; quantity: number }>
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemove: (itemId: string) => void
  onCompleteOrder: () => void
}

export default function OrderSummary({ cartItems, onUpdateQuantity, onRemove, onCompleteOrder }: OrderSummaryProps) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = total * 0.12 // 12% VAT for Philippines

  return (
    <div className="bg-card rounded-lg shadow-lg border border-border p-6 sticky top-6">
      <h2 className="text-2xl font-bold text-card-foreground mb-6">Order Summary</h2>

      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">Your cart is empty</p>
          <p className="text-muted-foreground text-sm mt-2">Add items to get started</p>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-background p-3 rounded-lg border border-border"
              >
                <div className="flex-1">
                  <p className="font-semibold text-card-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">₱{item.price.toFixed(2)} each</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-semibold text-card-foreground">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    +
                  </button>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="ml-2 p-2 text-destructive hover:bg-destructive/10 rounded transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-4 mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-muted-foreground">Subtotal:</span>
              <span className="font-semibold text-card-foreground">₱{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span className="text-muted-foreground">Tax (12%):</span>
              <span className="font-semibold text-card-foreground">₱{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg">
              <span className="font-bold text-card-foreground">Total:</span>
              <span className="font-bold text-accent text-xl">₱{(total + tax).toFixed(2)}</span>
            </div>
          </div>

          <Button
            onClick={onCompleteOrder}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 text-lg font-bold"
          >
            Complete Order
          </Button>
        </>
      )}
    </div>
  )
}
