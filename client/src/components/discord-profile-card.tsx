import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface DiscordProfile {
  username: string
  displayName: string
  id: string
  avatar?: string
  createdAt: string
}

interface DiscordProfileCardProps {
  profile: DiscordProfile
}

export function DiscordProfileCard({ profile }: DiscordProfileCardProps) {
  return (
    <Card data-testid="card-discord-profile">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <i className="fab fa-discord text-primary mr-2"></i>
          Discord Profile
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-start space-x-4">
          <div 
            className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-destructive flex-shrink-0"
            style={{
              backgroundImage: profile.avatar ? `url(${profile.avatar})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
            data-testid="img-avatar"
          />
          <div className="flex-1">
            <div className="font-mono text-sm space-y-1">
              <div>
                <span className="text-muted-foreground">Username:</span>{" "}
                <span className="text-primary" data-testid="text-username">{profile.username}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Display Name:</span>{" "}
                <span data-testid="text-displayname">{profile.displayName}</span>
              </div>
              <div>
                <span className="text-muted-foreground">User ID:</span>{" "}
                <span className="font-mono text-xs" data-testid="text-userid">{profile.id}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Account Created:</span>{" "}
                <span data-testid="text-created">{profile.createdAt}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
