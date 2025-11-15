"use client"

import { Button } from "@/components/ui/button"
import { Printer, Plus } from "lucide-react"

interface ReceiptProps {
  order: {
    ticketNumber: string
    items: Array<{ id: string; name: string; price: number; quantity: number }>
    total: number
  }
  onNewOrder: () => void
}

export default function Receipt({ order, onNewOrder }: ReceiptProps) {
  const subtotal = order.total
  const tax = subtotal * 0.12
  const finalTotal = subtotal + tax

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full">
        <div
          className="bg-card rounded-lg shadow-2xl border border-border p-3 print:shadow-none print:border-0 print:rounded-none print:p-2"
          style={{ maxHeight: "50mm" }}
        >
          {/* Header */}
          <div className="text-center mb-2 print:mb-1">
            <h1 className="text-lg font-bold text-card-foreground print:text-base">ORDER RECEIPT</h1>
            <p className="text-muted-foreground text-xs mt-0.5 print:text-xs">Thank you!</p>
          </div>

          {/* Ticket Number - Prominent */}
          <div className="bg-accent/10 border border-accent rounded p-2 mb-2 text-center print:mb-1 print:p-1.5">
            <p className="text-muted-foreground text-xs mb-0.5 print:text-xs">TICKET #</p>
            <p className="text-2xl font-bold text-accent print:text-xl">{order.ticketNumber}</p>
          </div>

          {/* Order Items - Compact */}
          <div className="mb-2 print:mb-1">
            <h2 className="font-bold text-card-foreground text-xs mb-1 print:text-xs">ITEMS</h2>
            <div className="space-y-1 print:space-y-0.5 text-xs">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between text-card-foreground print:text-xs">
                  <div className="flex-1">
                    <p className="font-semibold text-xs truncate">{item.name}</p>
                    <p className="text-muted-foreground text-xs">x{item.quantity}</p>
                  </div>
                  <p className="font-semibold text-xs ml-1">₱{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border my-1 print:my-0.5"></div>

          {/* Totals - Compact */}
          <div className="space-y-0.5 mb-2 print:mb-1 print:text-xs text-xs">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal:</span>
              <span>₱{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Tax (12%):</span>
              <span>₱{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-card-foreground border-t border-border pt-0.5 print:text-xs">
              <span>TOTAL:</span>
              <span className="text-accent text-sm print:text-base">₱{finalTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-muted-foreground mb-2 print:mb-1 print:text-xs">
            <p>Wait for your order</p>
            <p>at counter</p>
          </div>

          {/* Buttons - Hidden on Print */}
          <div className="space-y-3 print:hidden">
            <Button
              onClick={() => window.print()}
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-6 text-lg font-bold flex items-center justify-center gap-2"
            >
              <Printer size={20} />
              Print Order
            </Button>
            <Button
              onClick={onNewOrder}
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80 py-6 text-lg font-bold flex items-center justify-center gap-2"
            >
              <Plus size={20} />
              New Order
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
