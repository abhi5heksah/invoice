"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Heading } from "@/components/ui/heading"
import { DataTable } from "@/components/ui/data-table"
import { Modal } from "@/components/ui/modal"
import { useModal } from "@/hooks/use-modal"
import { invoices } from "@/lib/data"
import type { ColumnDef } from "@tanstack/react-table"
import { Download, FileText, Filter, Plus, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"

type Invoice = (typeof invoices)[0]

export default function InvoicesPage() {
  const invoiceModal = useModal()

  const invoiceColumns: ColumnDef<Invoice>[] = [
    {
      accessorKey: "id",
      header: "Invoice #",
      cell: ({ row }) => <div className="font-medium">{row.getValue("id")}</div>,
    },
    {
      accessorKey: "customer",
      header: "Customer",
    },
    {
      accessorKey: "date",
      header: "Date",
    },
    {
      accessorKey: "dueDate",
      header: "Due Date",
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ row }) => <div>${row.getValue("amount").toFixed(2)}</div>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string
        return (
          <StatusBadge
            variant={
              status === "paid" ? "success" : status === "pending" ? "pending" : status === "overdue" ? "error" : "info"
            }
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </StatusBadge>
        )
      },
    },
    {
      id: "actions",
      cell: () => (
        <Button variant="ghost" size="sm" asChild>
          <Link href="/finance/invoices/view">View</Link>
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <Heading
        title="Invoices"
        description="Manage and track your customer invoices"
        actions={
          <>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button className="bg-accent hover:bg-accent/90" onClick={invoiceModal.onOpen}>
              <Plus className="mr-2 h-4 w-4" />
              New Invoice
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search invoices..." className="w-full pl-8 bg-background" />
          </div>
          <Button variant="outline" size="icon" className="bg-background">
            <Filter className="h-4 w-4" />
            <span className="sr-only">Filter</span>
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="bg-background">
            <FileText className="mr-2 h-4 w-4" />
            Bulk Actions
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="px-6 py-4">
          <CardTitle>Invoices</CardTitle>
          <CardDescription>Manage and track your customer invoices</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={invoiceColumns} data={invoices} searchKey="customer" />
        </CardContent>
      </Card>

      <Modal
        title="Create Invoice"
        description="Enter the details to create a new invoice"
        isOpen={invoiceModal.isOpen}
        onClose={invoiceModal.onClose}
      >
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <label htmlFor="customer" className="text-sm font-medium">
              Customer
            </label>
            <Input id="customer" placeholder="Select customer" className="bg-background" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="invoice-date" className="text-sm font-medium">
                Invoice Date
              </label>
              <Input id="invoice-date" type="date" className="bg-background" />
            </div>
            <div className="space-y-2">
              <label htmlFor="due-date" className="text-sm font-medium">
                Due Date
              </label>
              <Input id="due-date" type="date" className="bg-background" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Items</label>
            <div className="rounded-md border">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="px-4 py-2 text-left text-sm">Item</th>
                    <th className="px-4 py-2 text-left text-sm">Quantity</th>
                    <th className="px-4 py-2 text-left text-sm">Price</th>
                    <th className="px-4 py-2 text-left text-sm">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-2">
                      <Input placeholder="Item name" className="bg-background" />
                    </td>
                    <td className="px-4 py-2">
                      <Input type="number" defaultValue={1} min={1} className="bg-background" />
                    </td>
                    <td className="px-4 py-2">
                      <Input type="number" defaultValue={0} min={0} step={0.01} className="bg-background" />
                    </td>
                    <td className="px-4 py-2">$0.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Button variant="outline" size="sm" className="mt-2 bg-background">
              Add Item
            </Button>
          </div>
          <div className="space-y-2">
            <label htmlFor="notes" className="text-sm font-medium">
              Notes
            </label>
            <textarea
              id="notes"
              rows={3}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              placeholder="Enter any additional notes"
            ></textarea>
          </div>
          <div className="flex justify-between pt-4">
            <div className="text-lg font-medium">Total: $0.00</div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={invoiceModal.onClose}>
                Cancel
              </Button>
              <Button className="bg-accent hover:bg-accent/90">Create Invoice</Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}

