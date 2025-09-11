"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Heading } from "@/components/ui/heading"
import { ArrowLeft, Download, Edit, Send, Printer } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function InvoiceViewPage() {
  const { toast } = useToast()
  const [status, setStatus] = useState("paid")

  const handleDownload = () => {
    toast({
      title: "Invoice Downloaded",
      description: "Invoice has been downloaded successfully",
      variant: "success",
    })
  }

  const handleSend = () => {
    toast({
      title: "Invoice Sent",
      description: "Invoice has been sent to the customer",
      variant: "success",
    })
  }

  const handlePrint = () => {
    toast({
      title: "Printing Invoice",
      description: "Invoice has been sent to the printer",
      variant: "success",
    })
    window.print()
  }

  const handleMarkAsPaid = () => {
    setStatus("paid")
    toast({
      title: "Status Updated",
      description: "Invoice has been marked as paid",
      variant: "success",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/finance/invoices">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <Heading
          title="Invoice #INV-001"
          description="View invoice details and manage payments"
          actions={
            <>
              <Button variant="outline" onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
              <Button variant="outline" onClick={handleSend}>
                <Send className="mr-2 h-4 w-4" />
                Send
              </Button>
              <Button variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                Print
              </Button>
              <Button className="bg-accent hover:bg-accent/90">
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </>
          }
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl">Invoice Details</CardTitle>
              <StatusBadge variant={status === "paid" ? "success" : status === "pending" ? "pending" : "error"}>
                {status === "paid" ? "Paid" : status === "pending" ? "Pending" : "Overdue"}
              </StatusBadge>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">From</h3>
                    <div className="mt-2">
                      <p className="font-medium">Your Company Name</p>
                      <p>123 Business Street</p>
                      <p>City, State 12345</p>
                      <p>GSTIN: 27AADCB2230M1ZT</p>
                      <p>contact@yourcompany.com</p>
                      <p>+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">To</h3>
                    <div className="mt-2">
                      <p className="font-medium">Acme Inc.</p>
                      <p>456 Client Avenue</p>
                      <p>Client City, State 67890</p>
                      <p>GSTIN: 29AADCS1234M1ZT</p>
                      <p>billing@acme.com</p>
                      <p>+1 (555) 987-6543</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Invoice Number</h3>
                    <p className="mt-1 font-medium">INV-001</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Invoice Date</h3>
                    <p className="mt-1">2023-04-01</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Due Date</h3>
                    <p className="mt-1">2023-05-01</p>
                  </div>
                </div>

                <Tabs defaultValue="items">
                  <TabsList>
                    <TabsTrigger value="items">Items</TabsTrigger>
                    <TabsTrigger value="gst">GST Details</TabsTrigger>
                  </TabsList>
                  <TabsContent value="items">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2">Items</h3>
                      <div className="rounded-md border">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b">
                              <th className="px-4 py-3 text-left text-sm">Item</th>
                              <th className="px-4 py-3 text-left text-sm">HSN/SAC</th>
                              <th className="px-4 py-3 text-right text-sm">Quantity</th>
                              <th className="px-4 py-3 text-right text-sm">Price</th>
                              <th className="px-4 py-3 text-right text-sm">GST</th>
                              <th className="px-4 py-3 text-right text-sm">Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b">
                              <td className="px-4 py-3">Website Design</td>
                              <td className="px-4 py-3">998314</td>
                              <td className="px-4 py-3 text-right">1</td>
                              <td className="px-4 py-3 text-right">₹67,796.61</td>
                              <td className="px-4 py-3 text-right">18%</td>
                              <td className="px-4 py-3 text-right">₹80,000.00</td>
                            </tr>
                            <tr className="border-b">
                              <td className="px-4 py-3">Logo Design</td>
                              <td className="px-4 py-3">998391</td>
                              <td className="px-4 py-3 text-right">1</td>
                              <td className="px-4 py-3 text-right">₹16,949.15</td>
                              <td className="px-4 py-3 text-right">18%</td>
                              <td className="px-4 py-3 text-right">₹20,000.00</td>
                            </tr>
                            <tr className="border-b">
                              <td className="px-4 py-3">Hosting (Monthly)</td>
                              <td className="px-4 py-3">998315</td>
                              <td className="px-4 py-3 text-right">2</td>
                              <td className="px-4 py-3 text-right">₹8,474.58</td>
                              <td className="px-4 py-3 text-right">18%</td>
                              <td className="px-4 py-3 text-right">₹20,000.00</td>
                            </tr>
                            <tr>
                              <td colSpan={3} className="px-4 py-3"></td>
                              <td className="px-4 py-3 text-right font-medium">Subtotal</td>
                              <td colSpan={2} className="px-4 py-3 text-right">
                                ₹93,220.34
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={3} className="px-4 py-3"></td>
                              <td className="px-4 py-3 text-right font-medium">CGST (9%)</td>
                              <td colSpan={2} className="px-4 py-3 text-right">
                                ₹8,389.83
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={3} className="px-4 py-3"></td>
                              <td className="px-4 py-3 text-right font-medium">SGST (9%)</td>
                              <td colSpan={2} className="px-4 py-3 text-right">
                                ₹8,389.83
                              </td>
                            </tr>
                            <tr>
                              <td colSpan={3} className="px-4 py-3"></td>
                              <td className="px-4 py-3 text-right font-medium">Total</td>
                              <td colSpan={2} className="px-4 py-3 text-right font-bold">
                                ₹1,20,000.00
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="gst">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2">GST Summary</h3>
                      <div className="rounded-md border">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b">
                              <th className="px-4 py-3 text-left text-sm">HSN/SAC</th>
                              <th className="px-4 py-3 text-right text-sm">Taxable Amount</th>
                              <th className="px-4 py-3 text-right text-sm">CGST</th>
                              <th className="px-4 py-3 text-right text-sm">SGST</th>
                              <th className="px-4 py-3 text-right text-sm">Total Tax</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b">
                              <td className="px-4 py-3">998314</td>
                              <td className="px-4 py-3 text-right">₹67,796.61</td>
                              <td className="px-4 py-3 text-right">₹6,101.69</td>
                              <td className="px-4 py-3 text-right">₹6,101.69</td>
                              <td className="px-4 py-3 text-right">₹12,203.39</td>
                            </tr>
                            <tr className="border-b">
                              <td className="px-4 py-3">998391</td>
                              <td className="px-4 py-3 text-right">₹16,949.15</td>
                              <td className="px-4 py-3 text-right">₹1,525.42</td>
                              <td className="px-4 py-3 text-right">₹1,525.42</td>
                              <td className="px-4 py-3 text-right">₹3,050.85</td>
                            </tr>
                            <tr className="border-b">
                              <td className="px-4 py-3">998315</td>
                              <td className="px-4 py-3 text-right">₹8,474.58</td>
                              <td className="px-4 py-3 text-right">₹762.71</td>
                              <td className="px-4 py-3 text-right">₹762.71</td>
                              <td className="px-4 py-3 text-right">₹1,525.42</td>
                            </tr>
                            <tr>
                              <td className="px-4 py-3 font-medium">Total</td>
                              <td className="px-4 py-3 text-right font-medium">₹93,220.34</td>
                              <td className="px-4 py-3 text-right font-medium">₹8,389.83</td>
                              <td className="px-4 py-3 text-right font-medium">₹8,389.83</td>
                              <td className="px-4 py-3 text-right font-medium">₹16,779.66</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Notes</h3>
                  <p className="mt-1">Thank you for your business. Payment is due within 30 days.</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Terms & Conditions</h3>
                  <p className="mt-1 text-sm">
                    1. Payment should be made within the due date.
                    <br />
                    2. All disputes are subject to local jurisdiction.
                    <br />
                    3. This is a computer-generated invoice and does not require a signature.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Payment Status</CardTitle>
              <CardDescription>Track payment information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <StatusBadge variant={status === "paid" ? "success" : status === "pending" ? "pending" : "error"}>
                    {status === "paid" ? "Paid" : status === "pending" ? "Pending" : "Overdue"}
                  </StatusBadge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className="font-medium">₹1,20,000.00</span>
                </div>
                {status === "paid" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Payment Date</span>
                      <span>2023-04-15</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Payment Method</span>
                      <span>Bank Transfer</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Transaction ID</span>
                      <span>TXN123456789</span>
                    </div>
                  </>
                )}
                {status !== "paid" && (
                  <Button className="w-full bg-accent hover:bg-accent/90 mt-2" onClick={handleMarkAsPaid}>
                    Mark as Paid
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Activity</CardTitle>
              <CardDescription>Recent invoice activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {status === "paid" && (
                  <div className="border-l-2 border-primary pl-4">
                    <p className="text-sm font-medium">Payment Received</p>
                    <p className="text-xs text-muted-foreground">Apr 15, 2023 at 10:30 AM</p>
                  </div>
                )}
                <div className="border-l-2 border-muted pl-4">
                  <p className="text-sm font-medium">Invoice Sent</p>
                  <p className="text-xs text-muted-foreground">Apr 02, 2023 at 09:15 AM</p>
                </div>
                <div className="border-l-2 border-muted pl-4">
                  <p className="text-sm font-medium">Invoice Created</p>
                  <p className="text-xs text-muted-foreground">Apr 01, 2023 at 03:45 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

