"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Heading } from "@/components/ui/heading"
import { ArrowLeft, Download, Edit, Trash2, Receipt, FileText } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { expenses } from "@/lib/data"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function ExpenseViewPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [expense, setExpense] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  // In a real app, you would fetch the expense data from your API
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const foundExpense = expenses.find((e) => e.id === params.id) || expenses[0]
      setExpense(foundExpense)
      setLoading(false)
    }, 500)
  }, [params.id])

  const handleEdit = () => {
    router.push(`/finance/expenses/${params.id}/edit`)
    toast({
      title: "Edit Expense",
      description: "You can now edit the expense details",
      variant: "default",
    })
  }

  const handleDelete = () => {
    setDeleteDialogOpen(false)
    // In a real app, you would delete the expense from your backend
    toast({
      title: "Expense Deleted",
      description: "Expense has been deleted successfully",
      variant: "success",
    })
    router.push("/finance/expenses")
  }

  const handleDownload = () => {
    toast({
      title: "Expense Details Downloaded",
      description: "Expense details have been downloaded successfully",
      variant: "success",
    })
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  if (!expense) {
    return <div className="flex items-center justify-center h-screen">Expense not found</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/finance/expenses">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <Heading
          title={`Expense #${expense.id}`}
          description={`Expense details and information`}
          actions={
            <>
              <Button variant="outline" onClick={handleDownload}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button
                variant="outline"
                onClick={() => setDeleteDialogOpen(true)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
              <Button className="bg-accent hover:bg-accent/90" onClick={handleEdit}>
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
            <CardHeader>
              <CardTitle>Expense Information</CardTitle>
              <CardDescription>Details and information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Vendor</h3>
                  <p className="mt-1">{expense.vendor}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Category</h3>
                  <p className="mt-1">{expense.category}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Date</h3>
                  <p className="mt-1">{expense.date}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Amount</h3>
                  <p className="mt-1">${expense.amount.toFixed(2)}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
                  <div className="mt-1">
                    <StatusBadge variant={expense.status === "paid" ? "success" : "pending"}>
                      {expense.status.charAt(0).toUpperCase() + expense.status.slice(1)}
                    </StatusBadge>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">Payment Method</h3>
                  <p className="mt-1">Credit Card</p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-medium text-muted-foreground">Description</h3>
                <p className="mt-1">
                  {expense.category === "Office Supplies"
                    ? "Purchase of office supplies including paper, pens, and notebooks for the marketing department."
                    : expense.category === "Software"
                      ? "Monthly subscription for cloud services and software licenses."
                      : expense.category === "Utilities"
                        ? "Monthly utility bill for electricity and water."
                        : expense.category === "Rent"
                          ? "Monthly office space rental payment."
                          : "Travel expenses for business trip including flights, accommodation, and meals."}
                </p>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="attachments" className="space-y-4">
            <TabsList>
              <TabsTrigger value="attachments">Attachments</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="accounting">Accounting</TabsTrigger>
            </TabsList>

            <TabsContent value="attachments" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Attachments</CardTitle>
                  <CardDescription>Receipts and supporting documents</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b pb-4">
                      <div className="flex items-center">
                        <Receipt className="h-8 w-8 mr-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Receipt.pdf</p>
                          <p className="text-sm text-muted-foreground">Added on {expense.date}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>

                    {expense.category === "Travel" && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <FileText className="h-8 w-8 mr-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">Travel_Itinerary.pdf</p>
                            <p className="text-sm text-muted-foreground">Added on {expense.date}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    )}

                    <div className="mt-4">
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Add Attachment
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Expense History</CardTitle>
                  <CardDescription>Activity and changes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {expense.status === "paid" && (
                      <div className="border-l-2 border-primary pl-4">
                        <p className="text-sm font-medium">Payment Processed</p>
                        <p className="text-xs text-muted-foreground">Apr 15, 2023 at 10:30 AM</p>
                        <p className="text-sm mt-1">
                          Payment of ${expense.amount.toFixed(2)} processed via Credit Card
                        </p>
                      </div>
                    )}
                    <div className="border-l-2 border-muted pl-4">
                      <p className="text-sm font-medium">Expense Approved</p>
                      <p className="text-xs text-muted-foreground">Apr 10, 2023 at 09:15 AM</p>
                      <p className="text-sm mt-1">Approved by John Smith</p>
                    </div>
                    <div className="border-l-2 border-muted pl-4">
                      <p className="text-sm font-medium">Expense Created</p>
                      <p className="text-xs text-muted-foreground">{expense.date} at 03:45 PM</p>
                      <p className="text-sm mt-1">Created by Sarah Johnson</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="accounting" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Accounting Details</CardTitle>
                  <CardDescription>Financial categorization</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Account</h3>
                        <p className="mt-1">
                          {expense.category === "Office Supplies"
                            ? "6100 - Office Supplies Expense"
                            : expense.category === "Software"
                              ? "6200 - Software Expense"
                              : expense.category === "Utilities"
                                ? "6300 - Utilities Expense"
                                : expense.category === "Rent"
                                  ? "6400 - Rent Expense"
                                  : "6500 - Travel Expense"}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Tax Code</h3>
                        <p className="mt-1">T1 - Standard Rate (18%)</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Tax Amount</h3>
                        <p className="mt-1">${(expense.amount * 0.18).toFixed(2)}</p>
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-muted-foreground">Net Amount</h3>
                        <p className="mt-1">${(expense.amount - expense.amount * 0.18).toFixed(2)}</p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">Cost Center</h3>
                      <p className="mt-1">
                        {expense.category === "Office Supplies"
                          ? "Administration"
                          : expense.category === "Software"
                            ? "IT Department"
                            : expense.category === "Utilities"
                              ? "Facilities"
                              : expense.category === "Rent"
                                ? "Facilities"
                                : "Sales Department"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Expense Summary</CardTitle>
              <CardDescription>Key information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Expense ID</span>
                  <span className="font-medium">{expense.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className="font-medium">${expense.amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <StatusBadge variant={expense.status === "paid" ? "success" : "pending"}>
                    {expense.status.charAt(0).toUpperCase() + expense.status.slice(1)}
                  </StatusBadge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Date</span>
                  <span className="font-medium">{expense.date}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vendor Information</CardTitle>
              <CardDescription>Expense vendor details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-medium">{expense.vendor}</p>
                <p className="text-sm">
                  123 Vendor Street
                  <br />
                  Suite 456
                  <br />
                  Supplier City, ST 12345
                  <br />
                  United States
                </p>
                <Button variant="outline" size="sm" className="mt-2" asChild>
                  <Link href={`/vendors/VEND-00${expense.id.split("-")[1]}`}>View Vendor</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {expense.status !== "paid" && (
                  <Button className="w-full" variant="outline">
                    Mark as Paid
                  </Button>
                )}
                <Button className="w-full" variant="outline">
                  <FileText className="mr-2 h-4 w-4" />
                  Add Receipt
                </Button>
                <Button className="w-full" variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export as PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure you want to delete this expense?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete the expense and all associated data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

