import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"

const scanningSteps = [
  'Initializing scan...',
  'Resolving Discord API...',
  'Fetching user profile...',
  'Tracing network routes...',
  'Analyzing IP geolocation...',
  'Gathering ISP information...',
  'Performing security analysis...',
  'Finalizing results...'
]

interface LoadingStateProps {
  onComplete: () => void
}

export function LoadingState({ onComplete }: LoadingStateProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const next = prev + 1
        setProgress(((next) / scanningSteps.length) * 100)
        
        if (next >= scanningSteps.length) {
          clearInterval(interval)
          setTimeout(onComplete, 500)
          return prev
        }
        
        return next
      })
    }, 800)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <Card data-testid="loading-state">
      <CardContent className="p-6">
        <div className="text-center">
          <Spinner size="lg" className="mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Scanning Network...</h3>
          <div className="loading-dots text-muted-foreground mb-4" data-testid="text-scanning">
            Analyzing target<span>.</span><span>.</span><span>.</span>
          </div>
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            <Progress value={progress} className="w-full" />
            <div data-testid="text-step">
              {currentStep < scanningSteps.length ? scanningSteps[currentStep] : 'Complete'}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
