import { useState } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

interface SearchFormProps {
  onSearch: (query: string) => void
  isLoading?: boolean
}

export function SearchForm({ onSearch, isLoading = false }: SearchFormProps) {
  const [query, setQuery] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim() && !isLoading) {
      onSearch(query.trim())
    }
  }

  return (
    <Card className="glow-red" data-testid="search-form">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-4 text-center text-glow">Advanced Network Scanner</h2>
        <p className="text-muted-foreground text-center mb-6">Enter a Discord username or ID to begin reconnaissance</p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="relative">
            <Input
              type="text"
              placeholder="Username or Discord ID"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent font-mono text-lg pr-16"
              disabled={isLoading}
              data-testid="input-search"
            />
            <Button 
              type="submit"
              disabled={!query.trim() || isLoading}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary hover:bg-primary/80 text-primary-foreground px-4 py-1 rounded-md transition-colors"
              data-testid="button-search"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
