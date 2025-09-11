"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { Heading } from "@/components/ui/heading"
import { DataTable } from "@/components/ui/data-table"
import { Modal } from "@/components/ui/modal"
import { useModal } from "@/hooks/use-modal"
import { expenses } from "@/lib/data"
import type { ColumnDef } from "@tanstack/react-table"
import { Download, Filter, Plus, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"

type Expense = (typeof expenses)[0]

export default function ExpensesPage() {
  const expenseModal = useModal()

  const expenseColumns: ColumnDef<Expense>[] = [
    {
      accessorKey: "id",
      header: "Expense ID",
      cell: ({ row }) => <div className="font-medium">{row.getValue("id")}</div>,
    },
    {
      accessorKey: "vendor",
      header: "Vendor",
    },
    {
      accessorKey: "category",
      header: "Category",
    },
    {
      accessorKey: "date",
      header: "Date",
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
          <StatusBadge variant={status === "paid" ? "success" : status === "pending" ? "pending" : "processing"}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </StatusBadge>
        )
      },
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <Button variant="ghost" size="sm" asChild>
          <Link href={`/finance/expenses/${row.original.id}`}>View</Link>
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <Heading
        title="Expenses"
        description="Manage and track your business expenses"
        actions={
          <>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button className="bg-accent hover:bg-accent/90" onClick={expenseModal.onOpen}>
              <Plus className="mr-2 h-4 w-4" />
              New Expense
            </Button>
          </>
        }
      />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search expenses..." className="w-full pl-8 bg-background" />
          </div>
          <Button variant="outline" size="icon" className="bg-background">
            <Filter className="h-4 w-4" />
            <span className="sr-only">Filter</span>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="px-6 py-4">
          <CardTitle>Expenses</CardTitle>
          <CardDescription>Manage and track your business expenses</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable columns={expenseColumns} data={expenses} searchKey="vendor" />
        </CardContent>
      </Card>

      <Modal
        title="Add Expense"
        description="Enter the details to add a new expense"
        isOpen={expenseModal.isOpen}
        onClose={expenseModal.onClose}
      >
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <label htmlFor="vendor" className="text-sm font-medium">
              Vendor
            </label>
            <Input id="vendor" placeholder="Enter vendor name" className="bg-background" />
          </div>
          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-medium">
              Category
            </label>
            <select id="category" className="w-full rounded-md border bg-background px-3 py-2 text-sm">
              <option value="">Select category</option>
              <option value="office-supplies">Office Supplies</option>
              <option value="software">Software</option>
              <option value="utilities">Utilities</option>
              <option value="rent">Rent</option>
              <option value="travel">Travel</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="expense-date" className="text-sm font-medium">
                Date
              </label>
              <Input id="expense-date" type="date" className="bg-background" />
            </div>
            <div className="space-y-2">
              <label htmlFor="amount" className="text-sm font-medium">
                Amount
              </label>
              <Input id="amount" type="number" min="0" step="0.01" placeholder="0.00" className="bg-background" />
            </div>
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
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={expenseModal.onClose}>
              Cancel
            </Button>
            <Button className="bg-accent hover:bg-accent/90">Add Expense</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

