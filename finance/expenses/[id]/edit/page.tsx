"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heading } from "@/components/ui/heading"
import { ArrowLeft, Save } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { FormSection } from "@/components/forms/form-section"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DatePicker } from "@/components/ui/date-picker"
import { Switch } from "@/components/ui/switch"

export default function ExpenseEditPage({ params }: { params: { id: string } }) {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Expense Updated",
        description: "Expense has been updated successfully",
        variant: "success",
      })
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href={`/finance/expenses/${params.id}`}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <Heading
          title={`Edit Expense #EXP-${params.id}`}
          description="Update expense details and information"
          actions={
            <Button onClick={handleSave} disabled={isLoading}>
              {isLoading ? (
                <>Saving...</>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          }
        />
      </div>

      <div className="grid gap-6">
        <Card>
          <CardContent className="pt-6">
            <FormSection title="Expense Information" description="Basic expense details">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="expense-number">Expense Number</Label>
                  <Input id="expense-number" defaultValue={`EXP-${params.id}`} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expense-date">Expense Date</Label>
                  <DatePicker />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select defaultValue="travel">
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="travel">Travel</SelectItem>
                      <SelectItem value="meals">Meals & Entertainment</SelectItem>
                      <SelectItem value="office">Office Supplies</SelectItem>
                      <SelectItem value="utilities">Utilities</SelectItem>
                      <SelectItem value="rent">Rent</SelectItem>
                      <SelectItem value="software">Software & Subscriptions</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Input id="amount" type="number" defaultValue="12500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select defaultValue="inr">
                    <SelectTrigger>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inr">INR (₹)</SelectItem>
                      <SelectItem value="usd">USD ($)</SelectItem>
                      <SelectItem value="eur">EUR (€)</SelectItem>
                      <SelectItem value="gbp">GBP (£)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="payment-method">Payment Method</Label>
                  <Select defaultValue="card">
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="card">Credit Card</SelectItem>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="bank">Bank Transfer</SelectItem>
                      <SelectItem value="upi">UPI</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </FormSection>

            <FormSection title="Vendor Information" description="Vendor details for this expense">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="vendor">Vendor</Label>
                  <Select defaultValue="airbnb">
                    <SelectTrigger>
                      <SelectValue placeholder="Select vendor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="airbnb">Airbnb</SelectItem>
                      <SelectItem value="uber">Uber</SelectItem>
                      <SelectItem value="amazon">Amazon</SelectItem>
                      <SelectItem value="office-depot">Office Depot</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invoice-number">Invoice/Receipt Number</Label>
                  <Input id="invoice-number" defaultValue="INV-12345" />
                </div>
              </div>
            </FormSection>

            <FormSection title="Tax Information" description="Tax details for this expense">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="tax-amount">Tax Amount</Label>
                  <Input id="tax-amount" type="number" defaultValue="1900" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tax-rate">Tax Rate (%)</Label>
                  <Input id="tax-rate" type="number" defaultValue="18" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hsn-sac">HSN/SAC Code</Label>
                  <Input id="hsn-sac" defaultValue="9964" />
                </div>
                <div className="flex items-center space-x-2 pt-8">
                  <Switch id="is-itc-eligible" defaultChecked />
                  <Label htmlFor="is-itc-eligible">Eligible for Input Tax Credit</Label>
                </div>
              </div>
            </FormSection>

            <FormSection title="Additional Information" description="Notes and details for this expense">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    defaultValue="Business trip to Mumbai for client meeting with Acme Inc."
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project">Project</Label>
                  <Select defaultValue="acme-website">
                    <SelectTrigger>
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="acme-website">Acme Website Redesign</SelectItem>
                      <SelectItem value="globex-app">Globex Mobile App</SelectItem>
                      <SelectItem value="internal">Internal Operations</SelectItem>
                      <SelectItem value="none">None</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="is-billable" defaultChecked />
                  <Label htmlFor="is-billable">Billable to Client</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="is-reimbursable" defaultChecked />
                  <Label htmlFor="is-reimbursable">Reimbursable</Label>
                </div>
              </div>
            </FormSection>

            <FormSection title="Receipt Upload" description="Attach receipt or supporting documents">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="receipt">Receipt</Label>
                  <div className="flex items-center gap-4">
                    <Input id="receipt" type="file" />
                    <Button variant="outline" type="button">
                      Upload
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">Current file: receipt-12345.pdf</p>
                </div>
              </div>
            </FormSection>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

