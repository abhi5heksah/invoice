"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, FileText, Filter, Plus, Search } from "lucide-react"
import Link from "next/link"

export default function FinancePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Finance</h1>
          <p className="text-muted-foreground">Manage your financial transactions and reports</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="bg-background">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button className="bg-accent hover:bg-accent/90">
            <Plus className="mr-2 h-4 w-4" />
            New Invoice
          </Button>
        </div>
      </div>

      <Tabs defaultValue="invoices" className="space-y-4">
        <TabsList>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="accounts">Accounts</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="invoices" className="space-y-4">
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
            <CardContent className="px-6 py-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Invoice #</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">INV-001</TableCell>
                    <TableCell>Acme Inc.</TableCell>
                    <TableCell>2023-04-01</TableCell>
                    <TableCell>2023-05-01</TableCell>
                    <TableCell>$1,200.00</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900 dark:text-green-200 dark:hover:bg-green-900">
                        Paid
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href="/finance/invoices/view">View</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">INV-002</TableCell>
                    <TableCell>Globex Corp</TableCell>
                    <TableCell>2023-04-05</TableCell>
                    <TableCell>2023-05-05</TableCell>
                    <TableCell>$2,500.00</TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200 dark:hover:bg-yellow-900">
                        Pending
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href="/finance/invoices/view">View</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">INV-003</TableCell>
                    <TableCell>Stark Industries</TableCell>
                    <TableCell>2023-04-10</TableCell>
                    <TableCell>2023-05-10</TableCell>
                    <TableCell>$5,000.00</TableCell>
                    <TableCell>
                      <Badge className="bg-red-100 text-red-800 hover:bg-red-100 dark:bg-red-900 dark:text-red-200 dark:hover:bg-red-900">
                        Overdue
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href="/finance/invoices/view">View</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">INV-004</TableCell>
                    <TableCell>Wayne Enterprises</TableCell>
                    <TableCell>2023-04-15</TableCell>
                    <TableCell>2023-05-15</TableCell>
                    <TableCell>$3,200.00</TableCell>
                    <TableCell>
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-900">
                        Draft
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href="/finance/invoices/view">View</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">INV-005</TableCell>
                    <TableCell>Umbrella Corp</TableCell>
                    <TableCell>2023-04-20</TableCell>
                    <TableCell>2023-05-20</TableCell>
                    <TableCell>$1,800.00</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900 dark:text-green-200 dark:hover:bg-green-900">
                        Paid
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href="/finance/invoices/view">View</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expenses" className="space-y-4">
          <div className="flex justify-end">
            <Button className="bg-accent hover:bg-accent/90" asChild>
              <Link href="/finance/expenses">
                <Plus className="mr-2 h-4 w-4" />
                Manage Expenses
              </Link>
            </Button>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Expenses</CardTitle>
              <CardDescription>View your latest expenses</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">EXP-001</TableCell>
                    <TableCell>Office Supplies Co.</TableCell>
                    <TableCell>Office Supplies</TableCell>
                    <TableCell>2023-04-02</TableCell>
                    <TableCell>$350.00</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900 dark:text-green-200 dark:hover:bg-green-900">
                        Paid
                      </Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">EXP-002</TableCell>
                    <TableCell>Cloud Services Inc.</TableCell>
                    <TableCell>Software</TableCell>
                    <TableCell>2023-04-05</TableCell>
                    <TableCell>$1,200.00</TableCell>
                    <TableCell>
                      <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200 dark:hover:bg-yellow-900">
                        Pending
                      </Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">EXP-003</TableCell>
                    <TableCell>City Power & Light</TableCell>
                    <TableCell>Utilities</TableCell>
                    <TableCell>2023-04-10</TableCell>
                    <TableCell>$450.00</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900 dark:text-green-200 dark:hover:bg-green-900">
                        Paid
                      </Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accounts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Chart of Accounts</CardTitle>
              <CardDescription>Manage your financial accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Balance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">1000</TableCell>
                    <TableCell>Cash</TableCell>
                    <TableCell>Asset</TableCell>
                    <TableCell>$25,000.00</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">1100</TableCell>
                    <TableCell>Accounts Receivable</TableCell>
                    <TableCell>Asset</TableCell>
                    <TableCell>$12,500.00</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">2000</TableCell>
                    <TableCell>Accounts Payable</TableCell>
                    <TableCell>Liability</TableCell>
                    <TableCell>$8,500.00</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">3000</TableCell>
                    <TableCell>Capital</TableCell>
                    <TableCell>Equity</TableCell>
                    <TableCell>$50,000.00</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">4000</TableCell>
                    <TableCell>Sales Revenue</TableCell>
                    <TableCell>Revenue</TableCell>
                    <TableCell>$35,000.00</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="card-hover">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Income Statement</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$23,775.11</div>
                <p className="text-xs text-muted-foreground">Net profit for current period</p>
                <Button variant="link" className="mt-4 h-8 p-0">
                  View Report
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Balance Sheet</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$79,000.00</div>
                <p className="text-xs text-muted-foreground">Total assets</p>
                <Button variant="link" className="mt-4 h-8 p-0">
                  View Report
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cash Flow</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$12,450.00</div>
                <p className="text-xs text-muted-foreground">Net cash flow for current period</p>
                <Button variant="link" className="mt-4 h-8 p-0">
                  View Report
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Financial Reports</CardTitle>
              <CardDescription>Access detailed financial reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-medium">Income Statement</h3>
                    <p className="text-sm text-muted-foreground">Profit and loss for the current period</p>
                  </div>
                  <Button variant="outline" className="bg-background">
                    Generate
                  </Button>
                </div>

                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-medium">Balance Sheet</h3>
                    <p className="text-sm text-muted-foreground">Assets, liabilities, and equity</p>
                  </div>
                  <Button variant="outline" className="bg-background">
                    Generate
                  </Button>
                </div>

                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <h3 className="font-medium">Cash Flow Statement</h3>
                    <p className="text-sm text-muted-foreground">Cash inflows and outflows</p>
                  </div>
                  <Button variant="outline" className="bg-background">
                    Generate
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Tax Report</h3>
                    <p className="text-sm text-muted-foreground">Tax summary for the current period</p>
                  </div>
                  <Button variant="outline" className="bg-background">
                    Generate
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

