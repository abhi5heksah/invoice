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

export default function InvoiceEditPage({ params }: { params: { id: string } }) {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: "Invoice Updated",
        description: "Invoice has been updated successfully",
        variant: "success",
      })
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href={`/finance/invoices/${params.id}`}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <Heading
          title={`Edit Invoice #INV-${params.id}`}
          description="Update invoice details and line items"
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
            <FormSection title="Invoice Information" description="Basic invoice details">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="invoice-number">Invoice Number</Label>
                  <Input id="invoice-number" defaultValue={`INV-${params.id}`} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invoice-date">Invoice Date</Label>
                  <DatePicker />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="due-date">Due Date</Label>
                  <DatePicker />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select defaultValue="pending">
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="payment-terms">Payment Terms</Label>
                  <Select defaultValue="net30">
                    <SelectTrigger>
                      <SelectValue placeholder="Select terms" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="net15">Net 15</SelectItem>
                      <SelectItem value="net30">Net 30</SelectItem>
                      <SelectItem value="net45">Net 45</SelectItem>
                      <SelectItem value="net60">Net 60</SelectItem>
                    </SelectContent>
                  </Select>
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
              </div>
            </FormSection>

            <FormSection title="Client Information" description="Client billing details">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="client">Client</Label>
                  <Select defaultValue="acme">
                    <SelectTrigger>
                      <SelectValue placeholder="Select client" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="acme">Acme Inc.</SelectItem>
                      <SelectItem value="globex">Globex Corporation</SelectItem>
                      <SelectItem value="stark">Stark Industries</SelectItem>
                      <SelectItem value="wayne">Wayne Enterprises</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="client-gstin">Client GSTIN</Label>
                  <Input id="client-gstin" defaultValue="29AADCS1234M1ZT" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="billing-address">Billing Address</Label>
                  <Textarea id="billing-address" defaultValue="456 Client Avenue, Client City, State 67890" />
                </div>
              </div>
            </FormSection>

            <FormSection title="Line Items" description="Products and services included in this invoice">
              <div className="space-y-4">
                <div className="rounded-md border">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm">Item</th>
                        <th className="px-4 py-3 text-left text-sm">HSN/SAC</th>
                        <th className="px-4 py-3 text-right text-sm">Quantity</th>
                        <th className="px-4 py-3 text-right text-sm">Price</th>
                        <th className="px-4 py-3 text-right text-sm">GST %</th>
                        <th className="px-4 py-3 text-right text-sm">Total</th>
                        <th className="px-4 py-3 text-right text-sm">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="px-4 py-3">
                          <Input defaultValue="Website Design" className="w-full" />
                        </td>
                        <td className="px-4 py-3">
                          <Input defaultValue="998314" className="w-full" />
                        </td>
                        <td className="px-4 py-3">
                          <Input type="number" defaultValue="1" className="w-20 text-right" />
                        </td>
                        <td className="px-4 py-3">
                          <Input type="number" defaultValue="67796.61" className="w-28 text-right" />
                        </td>
                        <td className="px-4 py-3">
                          <Input type="number" defaultValue="18" className="w-20 text-right" />
                        </td>
                        <td className="px-4 py-3">
                          <Input type="number" defaultValue="80000.00" className="w-28 text-right" readOnly />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button variant="ghost" size="sm">
                            Remove
                          </Button>
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-4 py-3">
                          <Input defaultValue="Logo Design" className="w-full" />
                        </td>
                        <td className="px-4 py-3">
                          <Input defaultValue="998391" className="w-full" />
                        </td>
                        <td className="px-4 py-3">
                          <Input type="number" defaultValue="1" className="w-20 text-right" />
                        </td>
                        <td className="px-4 py-3">
                          <Input type="number" defaultValue="16949.15" className="w-28 text-right" />
                        </td>
                        <td className="px-4 py-3">
                          <Input type="number" defaultValue="18" className="w-20 text-right" />
                        </td>
                        <td className="px-4 py-3">
                          <Input type="number" defaultValue="20000.00" className="w-28 text-right" readOnly />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button variant="ghost" size="sm">
                            Remove
                          </Button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <Button variant="outline">Add Item</Button>
              </div>
            </FormSection>

            <FormSection title="Additional Information" description="Notes and terms for this invoice">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    defaultValue="Thank you for your business. Payment is due within 30 days."
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="terms">Terms & Conditions</Label>
                  <Textarea
                    id="terms"
                    defaultValue="1. Payment should be made within the due date.
2. All disputes are subject to local jurisdiction.
3. This is a computer-generated invoice and does not require a signature."
                    rows={5}
                  />
                </div>
              </div>
            </FormSection>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

