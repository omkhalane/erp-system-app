
import { Badge } from "@/components/ui/badge"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Package } from "lucide-react"

const products = [
  {
    name: "Laser-Guided Scissors",
    status: "Active",
    price: "$49.99",
    totalStock: 120,
    reorderLevel: 25,
  },
  {
    name: "Autonomous Office Chair",
    status: "Active",
    price: "$399.99",
    totalStock: 30,
    reorderLevel: 10,
  },
  {
    name: "Smart-Ink Pen",
    status: "Draft",
    price: "$24.99",
    totalStock: 200,
    reorderLevel: 50,
  },
  {
    name: "Perpetual Motion Machine",
    status: "Archived",
    price: "$999,999.99",
    totalStock: 1,
    reorderLevel: 1,
  },
  {
    name: "Self-Watering Plant Pot",
    status: "Active",
    price: "$39.99",
    totalStock: 75,
    reorderLevel: 20,
  },
]

export default function InventoryPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Inventory</h1><span className="ml-auto text-xs text-muted-foreground">Sample data · Read only</span>
        
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Products</CardTitle>
          <CardDescription>
            Explore sample products and inventory levels.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Image</span>
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="hidden md:table-cell">
                  Total Stock
                </TableHead>
                <TableHead className="hidden md:table-cell">
                  Reorder Level
                </TableHead>
                
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.name}>
                  <TableCell className="hidden sm:table-cell">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-muted" aria-hidden="true"><Package className="h-5 w-5 text-muted-foreground" /></div>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <Badge variant={product.status === "Archived" ? "secondary" : "outline"}>
                        {product.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{product.price}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    {product.totalStock}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {product.reorderLevel}
                  </TableCell>
                  
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
