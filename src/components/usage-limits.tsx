"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  CreditCard, 
  Crown, 
  Zap,
  ArrowUpRight,
  Info
} from "lucide-react"
import Link from "next/link"

interface UsageLimitProps {
  currentUsage: {
    invoiceCount: number
    scanCount: number
    planLimit: number
    daysRemaining: number
    currentPeriod: string
  }
  plans: Array<{
    id: string
    name: string
    price: number
    invoiceLimit: number
    features: string[]
  }>
  onUpgrade?: (planId: string) => void
}

export function UsageLimits({ currentUsage, plans, onUpgrade }: UsageLimitProps) {
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const usagePercentage = (currentUsage.invoiceCount / currentUsage.planLimit) * 100
  const isNearLimit = usagePercentage >= 80
  const isOverLimit = usagePercentage >= 100

  useEffect(() => {
    if (isNearLimit || isOverLimit) {
      setShowUpgradePrompt(true)
    }
  }, [isNearLimit, isOverLimit])

  const getUsageStatus = () => {
    if (isOverLimit) return { color: "text-red-600", icon: AlertTriangle, text: "Limit Exceeded" }
    if (isNearLimit) return { color: "text-yellow-600", icon: Clock, text: "Near Limit" }
    return { color: "text-green-600", icon: CheckCircle, text: "On Track" }
  }

  const usageStatus = getUsageStatus()

  const handleUpgrade = (planId: string) => {
    setSelectedPlan(planId)
    if (onUpgrade) {
      onUpgrade(planId)
    }
  }

  if (showUpgradePrompt) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold flex items-center">
                  <usageStatus.icon className={`h-6 w-6 mr-2 ${usageStatus.color}`} />
                  {usageStatus.text}
                </h2>
                <p className="text-gray-600 mt-1">
                  {isOverLimit 
                    ? "You've exceeded your monthly invoice limit. Upgrade to continue generating invoices."
                    : "You're approaching your monthly limit. Upgrade to avoid service interruption."
                  }
                </p>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowUpgradePrompt(false)}
              >
                ×
              </Button>
            </div>

            {/* Current Usage Overview */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Current Usage</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Invoices Generated</span>
                      <span className={usageStatus.color}>
                        {currentUsage.invoiceCount} / {currentUsage.planLimit}
                      </span>
                    </div>
                    <Progress value={Math.min(usagePercentage, 100)} className="h-2" />
                    <p className="text-sm text-gray-600 mt-1">
                      {usagePercentage.toFixed(1)}% of monthly limit used
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Scans Performed:</span>
                      <span className="ml-2 font-medium">{currentUsage.scanCount}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Days Remaining:</span>
                      <span className="ml-2 font-medium">{currentUsage.daysRemaining}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upgrade Options */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Choose Your Plan</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {plans
                  .filter(plan => plan.invoiceLimit > currentUsage.planLimit)
                  .map((plan) => (
                    <Card key={plan.id} className={`cursor-pointer transition-all ${
                      selectedPlan === plan.id ? 'ring-2 ring-blue-500' : 'hover:shadow-md'
                    }`} onClick={() => handleUpgrade(plan.id)}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{plan.name}</CardTitle>
                          {plan.name === "Enterprise" && (
                            <Badge className="bg-yellow-500 text-white">
                              <Crown className="h-3 w-3 mr-1" />
                              Best Value
                            </Badge>
                          )}
                        </div>
                        <div className="text-2xl font-bold">₹{plan.price}<span className="text-sm font-normal text-gray-600">/month</span></div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex items-center text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                            <span>{plan.invoiceLimit === -1 ? "Unlimited" : plan.invoiceLimit} invoices/month</span>
                          </div>
                          {plan.features.slice(0, 3).map((feature, index) => (
                            <div key={index} className="flex items-center text-sm">
                              <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 mt-6">
              <Button 
                variant="outline" 
                onClick={() => setShowUpgradePrompt(false)}
                className="flex-1"
              >
                Maybe Later
              </Button>
              <Button 
                onClick={() => {
                  if (selectedPlan) {
                    onUpgrade?.(selectedPlan)
                    setShowUpgradePrompt(false)
                  }
                }}
                disabled={!selectedPlan}
                className="flex-1"
              >
                Upgrade Now
                <ArrowUpRight className="h-4 w-4 ml-2" />
              </Button>
            </div>

            {/* Additional Info */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-start">
                <Info className="h-4 w-4 text-blue-600 mt-0.5 mr-2" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">What happens when you upgrade:</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Immediate access to higher invoice limits</li>
                    <li>• Pro-rated billing for the current month</li>
                    <li>• All your data and settings are preserved</li>
                    <li>• Cancel anytime, no long-term contracts</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Inline usage widget for dashboard
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center text-base">
          <usageStatus.icon className={`h-4 w-4 mr-2 ${usageStatus.color}`} />
          Monthly Usage
        </CardTitle>
        <CardDescription className="text-xs">
          {currentUsage.currentPeriod} • {currentUsage.daysRemaining} days remaining
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">Invoices</span>
              <span className={`text-sm ${usageStatus.color}`}>
                {currentUsage.invoiceCount} / {currentUsage.planLimit}
              </span>
            </div>
            <Progress value={Math.min(usagePercentage, 100)} className="h-2" />
          </div>
          
          {isNearLimit && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="text-xs">
                You're approaching your limit.{" "}
                <button 
                  onClick={() => setShowUpgradePrompt(true)}
                  className="text-blue-600 hover:underline font-medium"
                >
                  Upgrade now
                </button>
              </AlertDescription>
            </Alert>
          )}
          
          {isOverLimit && (
            <Alert className="border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-xs text-red-800">
                Limit exceeded.{" "}
                <button 
                  onClick={() => setShowUpgradePrompt(true)}
                  className="text-red-600 hover:underline font-medium"
                >
                  Upgrade to continue
                </button>
              </AlertDescription>
            </Alert>
          )}
          
          <div className="flex justify-between items-center pt-2">
            <span className="text-xs text-gray-500">
              Additional invoices: ₹10 each
            </span>
            <Link href="/billing">
              <Button variant="outline" size="sm">
                <CreditCard className="h-3 w-3 mr-1" />
                Billing
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}