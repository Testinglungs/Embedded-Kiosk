"use client"

import { Button } from "@/components/ui/button"
import { ChefHat } from "lucide-react"

interface IdleScreenProps {
  onStart: () => void
}

export default function IdleScreen({ onStart }: IdleScreenProps) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-primary to-primary/80 flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-md">
        {/* Logo/Icon */}
        <div className="flex justify-center">
          <div className="bg-secondary rounded-full p-8">
            <ChefHat size={64} className="text-secondary-foreground" />
          </div>
        </div>

        {/* Welcome Text */}
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-primary-foreground">Welcome</h1>
          <p className="text-xl text-primary-foreground/90">to our restaurant</p>
          <p className="text-base text-primary-foreground/70">Tap to start ordering</p>
        </div>

        {/* Start Button */}
        <Button
          onClick={onStart}
          className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 py-8 text-2xl font-bold rounded-lg shadow-lg"
        >
          Start Ordering
        </Button>

        {/* Footer */}
        <p className="text-sm text-primary-foreground/60">Fast, easy, and delicious</p>
      </div>
    </main>
  )
}
