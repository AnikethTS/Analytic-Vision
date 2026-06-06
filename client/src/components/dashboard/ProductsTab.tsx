import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Package, TrendingUp, TrendingDown, ArrowUpDown } from "lucide-react";
import { productsData } from "@/lib/mockData";
import { format } from "date-fns";

const COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ef4444", "#6366f1"];

export default function ProductsTab() {
  const [sortBy, setSortBy] = useState<"clicks" | "name">("clicks");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const sortedProducts = [...productsData].sort((a, b) => {
    if (sortBy === "clicks") {
      return sortOrder === "desc" ? b.clicks - a.clicks : a.clicks - b.clicks;
    }
    return sortOrder === "desc"
      ? b.name.localeCompare(a.name)
      : a.name.localeCompare(b.name);
  });

  const toggleSort = (column: "clicks" | "name") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "desc" ? "asc" : "desc");
    } else {
      setSortBy(column);
      setSortOrder("desc");
    }
  };

  const mostClicked = productsData.reduce((max, p) =>
    p.clicks > max.clicks ? p : max
  );
  const leastClicked = productsData.reduce((min, p) =>
    p.clicks < min.clicks ? p : min
  );

  const pieData = productsData.map((p) => ({
    name: p.name,
    value: p.clicks,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-0 shadow-md bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">
                    Most Clicked Product
                  </p>
                  <p className="text-2xl font-bold font-display mt-1">
                    {mostClicked.name}
                  </p>
                  <p className="text-emerald-100 text-sm mt-2">
                    {mostClicked.clicks.toLocaleString()} clicks ({mostClicked.percentage}%)
                  </p>
                </div>
                <div className="p-3 bg-white/20 rounded-xl">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-0 shadow-md bg-gradient-to-br from-rose-500 to-rose-600 text-white">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-rose-100 text-sm font-medium">
                    Least Clicked Product
                  </p>
                  <p className="text-2xl font-bold font-display mt-1">
                    {leastClicked.name}
                  </p>
                  <p className="text-rose-100 text-sm mt-2">
                    {leastClicked.clicks.toLocaleString()} clicks ({leastClicked.percentage}%)
                  </p>
                </div>
                <div className="p-3 bg-white/20 rounded-xl">
                  <TrendingDown className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-display font-semibold text-slate-900 flex items-center gap-2">
              <Package className="w-5 h-5 text-blue-600" />
              Product Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-100">
                    <TableHead
                      className="cursor-pointer hover:bg-slate-50 transition-colors"
                      onClick={() => toggleSort("name")}
                    >
                      <div className="flex items-center gap-2">
                        Product Name
                        <ArrowUpDown className="w-4 h-4 text-slate-400" />
                      </div>
                    </TableHead>
                    <TableHead
                      className="cursor-pointer hover:bg-slate-50 transition-colors"
                      onClick={() => toggleSort("clicks")}
                    >
                      <div className="flex items-center gap-2">
                        Click Count
                        <ArrowUpDown className="w-4 h-4 text-slate-400" />
                      </div>
                    </TableHead>
                    <TableHead>Click %</TableHead>
                    <TableHead>Last Clicked</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedProducts.map((product, index) => (
                    <TableRow
                      key={product.id}
                      className="border-slate-100 hover:bg-slate-50/50"
                      data-testid={`row-product-${product.id}`}
                    >
                      <TableCell className="font-medium text-slate-900">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          />
                          {product.name}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold text-slate-900">
                          {product.clicks.toLocaleString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className="bg-blue-50 text-blue-700 hover:bg-blue-50"
                        >
                          {product.percentage}%
                        </Badge>
                      </TableCell>
                      <TableCell className="text-slate-500">
                        {format(new Date(product.lastClicked), "MMM d, h:mm a")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-0 shadow-md bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-display font-semibold text-slate-900">
                Product vs Clicks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={productsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      tickLine={false}
                      axisLine={{ stroke: "#e2e8f0" }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      tickLine={false}
                      axisLine={{ stroke: "#e2e8f0" }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "none",
                        borderRadius: "12px",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Bar dataKey="clicks" radius={[6, 6, 0, 0]}>
                      {productsData.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-0 shadow-md bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-display font-semibold text-slate-900">
                Click Share Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {pieData.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "none",
                        borderRadius: "12px",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                      }}
                      formatter={(value: number) => [
                        `${value.toLocaleString()} clicks`,
                        "Clicks",
                      ]}
                    />
                    <Legend
                      layout="vertical"
                      align="right"
                      verticalAlign="middle"
                      iconType="circle"
                      iconSize={10}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
