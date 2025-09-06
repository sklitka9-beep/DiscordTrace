import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface LocationData {
  country: string
  region: string
  city: string
  zip: string
  latitude: string
  longitude: string
  timezone: string
  accuracy: string
}

interface LocationCardProps {
  location: LocationData
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <Card data-testid="card-location">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <i className="fas fa-map-marker-alt text-primary mr-2"></i>
          Geolocation Data
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="text-center p-4 bg-muted rounded-lg">
            <div className="text-2xl font-bold text-primary" data-testid="text-country">{location.country}</div>
            <div className="text-sm text-muted-foreground">Country</div>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <div className="text-2xl font-bold" data-testid="text-region">{location.region}</div>
            <div className="text-sm text-muted-foreground">Region</div>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <div className="text-2xl font-bold" data-testid="text-city">{location.city}</div>
            <div className="text-sm text-muted-foreground">City</div>
          </div>
          <div className="text-center p-4 bg-muted rounded-lg">
            <div className="text-2xl font-bold font-mono" data-testid="text-zip">{location.zip}</div>
            <div className="text-sm text-muted-foreground">Postal Code</div>
          </div>
        </div>
        <div className="p-4 bg-muted rounded-lg font-mono text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-muted-foreground">Latitude:</span>{" "}
              <span data-testid="text-latitude">{location.latitude}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Longitude:</span>{" "}
              <span data-testid="text-longitude">{location.longitude}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Timezone:</span>{" "}
              <span data-testid="text-timezone">{location.timezone}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Accuracy:</span>{" "}
              <span className="text-green-400" data-testid="text-accuracy">{location.accuracy}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
