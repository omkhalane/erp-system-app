import { MoreHorizontal, PlusCircle } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Image from "next/image"

const products = [
  {
    name: "Laser-Guided Scissors",
    status: "Active",
    price: "$49.99",
    totalStock: 120,
    reorderLevel: 25,
    imageUrl: "https://placehold.co/64x64.png",
    dataAiHint: "gadget product"
  },
  {
    name: "Autonomous Office Chair",
    status: "Active",
    price: "$399.99",
    totalStock: 30,
    reorderLevel: 10,
    imageUrl: "https://placehold.co/64x64.png",
    dataAiHint: "office furniture"
  },
  {
    name: "Smart-Ink Pen",
    status: "Draft",
    price: "$24.99",
    totalStock: 200,
    reorderLevel: 50,
    imageUrl: "https://placehold.co/64x64.png",
    dataAiHint: "stationery tech"
  },
  {
    name: "Perpetual Motion Machine",
    status: "Archived",
    price: "$999,999.99",
    totalStock: 1,
    reorderLevel: 1,
    imageUrl: "https://placehold.co/64x64.png",
    dataAiHint: "abstract invention"
  },
  {
    name: "Self-Watering Plant Pot",
    status: "Active",
    price: "$39.99",
    totalStock: 75,
    reorderLevel: 20,
    imageUrl: "https://placehold.co/64x64.png",
    dataAiHint: "home garden"
  },
]

export default function InventoryPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Inventory</h1>
        <div className="ml-auto flex items-center gap-2">
            <Button size="sm" className="h-8 gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Add Product
                </span>
            </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Products</CardTitle>
          <CardDescription>
            Manage your products and view their inventory levels.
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
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.name}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt="Product image"
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={product.imageUrl}
                      width="64"
                      data-ai-hint={product.dataAiHint}
                    />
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
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
