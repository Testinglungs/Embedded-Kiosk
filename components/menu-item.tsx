"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

interface MenuItemProps {
  item: {
    id: string
    name: string
    description: string
    price: number
    image: string
  }
  onAddToCart: (item: { id: string; name: string; price: number }) => void
}

export default function MenuItem({ item, onAddToCart }: MenuItemProps) {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-border">
      <div className="relative h-40 w-full bg-muted">
        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-card-foreground">{item.name}</h3>
        <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-accent">₱{item.price.toFixed(2)}</span>
          <Button
            onClick={() => onAddToCart({ id: item.id, name: item.name, price: item.price })}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            size="sm"
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  )
}
