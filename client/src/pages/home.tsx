import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { SearchForm } from "@/components/search-form"
import { LoadingState } from "@/components/loading-state"
import { ResultsDisplay } from "@/components/results-display"
import { useToast } from "@/hooks/use-toast"

type ScanState = "idle" | "loading" | "results" | "error"

export default function Home() {
  const [scanState, setScanState] = useState<ScanState>("idle")
  const [currentQuery, setCurrentQuery] = useState<string>("")
  const { toast } = useToast()

  const { data: scanResult, isLoading, error } = useQuery({
    queryKey: ["/api/scan", currentQuery],
    enabled: scanState === "loading" && !!currentQuery,
    retry: false,
  })

  const typedScanResult = scanResult as any

  const handleSearch = (query: string) => {
    setCurrentQuery(query)
    setScanState("loading")
  }

  const handleLoadingComplete = () => {
    if (error) {
      setScanState("error")
      toast({
        title: "Scan Failed",
        description: "Failed to retrieve Discord profile information.",
        variant: "destructive",
      })
    } else if (typedScanResult) {
      setScanState("results")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-search text-primary-foreground"></i>
              </div>
              <h1 className="text-xl font-bold text-glow">Discord IP Finder</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>System Online</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <SearchForm 
            onSearch={handleSearch} 
            isLoading={scanState === "loading"} 
          />
        </div>

        {scanState === "loading" && (
          <div className="mb-8">
            <LoadingState onComplete={handleLoadingComplete} />
          </div>
        )}

        {scanState === "results" && typedScanResult && (
          <ResultsDisplay result={typedScanResult} />
        )}
      </main>
    </div>
  )
}
