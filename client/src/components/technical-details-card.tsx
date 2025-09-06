import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TechnicalDetailsCardProps {
  lastScan: string
}

export function TechnicalDetailsCard({ lastScan }: TechnicalDetailsCardProps) {
  return (
    <Card data-testid="card-technical">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <i className="fas fa-code text-primary mr-2"></i>
          Technical Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-2 text-primary">Network Details</h4>
            <div className="font-mono text-sm space-y-1">
              <div>
                <span className="text-muted-foreground">Protocol:</span> IPv4
              </div>
              <div>
                <span className="text-muted-foreground">Port Scan:</span>{" "}
                <span className="text-green-400">22, 80, 443 Open</span>
              </div>
              <div>
                <span className="text-muted-foreground">OS Fingerprint:</span> Windows 10/11
              </div>
              <div>
                <span className="text-muted-foreground">Browser:</span> Chrome/Firefox
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-primary">Security Analysis</h4>
            <div className="font-mono text-sm space-y-1">
              <div>
                <span className="text-muted-foreground">VPN:</span>{" "}
                <span className="text-red-400">Not Detected</span>
              </div>
              <div>
                <span className="text-muted-foreground">Tor Exit Node:</span>{" "}
                <span className="text-red-400">No</span>
              </div>
              <div>
                <span className="text-muted-foreground">Risk Level:</span>{" "}
                <span className="text-yellow-400">Medium</span>
              </div>
              <div>
                <span className="text-muted-foreground">Last Scan:</span>{" "}
                <span data-testid="text-lastscan">{lastScan}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
