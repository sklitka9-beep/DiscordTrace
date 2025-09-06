import { DiscordProfileCard } from "./discord-profile-card"
import { NetworkInfoCard } from "./network-info-card"
import { LocationCard } from "./location-card"
import { TechnicalDetailsCard } from "./technical-details-card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"

interface ScanResult {
  profile: {
    username: string
    displayName: string
    id: string
    avatar?: string
    createdAt: string
  }
  networkInfo: {
    ipAddress: string
    isp: string
    connectionType: string
    proxy: string
  }
  location: {
    country: string
    region: string
    city: string
    zip: string
    latitude: string
    longitude: string
    timezone: string
    accuracy: string
  }
  lastScan: string
}

interface ResultsDisplayProps {
  result: ScanResult
}

export function ResultsDisplay({ result }: ResultsDisplayProps) {
  return (
    <div className="space-y-6" data-testid="results-section">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DiscordProfileCard profile={result.profile} />
        <NetworkInfoCard networkInfo={result.networkInfo} />
      </div>

      <LocationCard location={result.location} />

      <TechnicalDetailsCard lastScan={result.lastScan} />

      <Alert className="bg-destructive/10 border-destructive/20">
        <AlertTriangle className="h-4 w-4 text-destructive" />
        <AlertDescription className="text-sm">
          <p className="font-semibold text-destructive mb-1">Educational Purpose Only</p>
          <p className="text-muted-foreground">
            This tool is for demonstration purposes only. IP addresses shown are randomly generated and not associated with actual users. 
            Real IP tracking without consent may violate privacy laws.
          </p>
        </AlertDescription>
      </Alert>
    </div>
  )
}
