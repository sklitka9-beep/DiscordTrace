import { Copy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface NetworkInfo {
  ipAddress: string
  isp: string
  connectionType: string
  proxy: string
}

interface NetworkInfoCardProps {
  networkInfo: NetworkInfo
}

export function NetworkInfoCard({ networkInfo }: NetworkInfoCardProps) {
  const { toast } = useToast()

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Copied to clipboard",
        description: `${label} copied successfully`,
      })
    })
  }

  return (
    <Card data-testid="card-network-info">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <i className="fas fa-network-wired text-primary mr-2"></i>
          Network Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="font-mono text-sm space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">IP Address:</span>
            <div className="flex items-center space-x-2">
              <span className="text-primary font-semibold" data-testid="text-ip">{networkInfo.ipAddress}</span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                onClick={() => copyToClipboard(networkInfo.ipAddress, "IP Address")}
                data-testid="button-copy-ip"
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">ISP:</span>
            <span data-testid="text-isp">{networkInfo.isp}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Connection:</span>
            <span data-testid="text-connection">{networkInfo.connectionType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Proxy:</span>
            <span className="text-red-400" data-testid="text-proxy">{networkInfo.proxy}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
