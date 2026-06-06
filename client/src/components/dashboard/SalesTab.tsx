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
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import {
  DollarSign,
  TrendingUp,
  ShoppingCart,
  CreditCard,
  Users,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const salesData = {
  totalRevenue: 125840,
  totalOrders: 1847,
  averageOrderValue: 68.12,
  conversionRate: 3.2,
  newCustomers: 342,
  returningCustomers: 1505,
};

const salesOverTime = [
  { date: "Jan 1", revenue: 4200, orders: 62 },
  { date: "Jan 2", revenue: 4800, orders: 71 },
  { date: "Jan 3", revenue: 3900, orders: 58 },
  { date: "Jan 4", revenue: 5600, orders: 82 },
  { date: "Jan 5", revenue: 5100, orders: 75 },
  { date: "Jan 6", revenue: 6200, orders: 91 },
  { date: "Jan 7", revenue: 7100, orders: 104 },
  { date: "Jan 8", revenue: 6800, orders: 99 },
  { date: "Jan 9", revenue: 8200, orders: 120 },
  { date: "Jan 10", revenue: 7600, orders: 111 },
  { date: "Jan 11", revenue: 9100, orders: 133 },
  { date: "Jan 12", revenue: 8500, orders: 124 },
  { date: "Jan 13", revenue: 10200, orders: 149 },
  { date: "Jan 14", revenue: 11500, orders: 168 },
];

const topSalesProducts = [
  { id: 1, name: "Premium Plan", sales: 892, revenue: 44600, growth: 12.5 },
  { id: 2, name: "Enterprise Suite", sales: 456, revenue: 34200, growth: 8.3 },
  { id: 3, name: "Pro Tools", sales: 324, revenue: 19440, growth: -2.1 },
  { id: 4, name: "Starter Pack", sales: 289, revenue: 8670, growth: 15.7 },
  { id: 5, name: "Add-ons Bundle", sales: 186, revenue: 5580, growth: 6.2 },
];

const revenueByChannel = [
  { channel: "Direct", revenue: 52000 },
  { channel: "Organic", revenue: 38000 },
  { channel: "Referral", revenue: 21000 },
  { channel: "Social", revenue: 14840 },
];

const kpiCards = [
  {
    title: "Total Revenue",
    value: `$${salesData.totalRevenue.toLocaleString()}`,
    icon: DollarSign,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    change: "+18.2%",
    positive: true,
  },
  {
    title: "Total Orders",
    value: salesData.totalOrders.toLocaleString(),
    icon: ShoppingCart,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    change: "+12.5%",
    positive: true,
  },
  {
    title: "Avg Order Value",
    value: `$${salesData.averageOrderValue.toFixed(2)}`,
    icon: CreditCard,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    change: "+5.1%",
    positive: true,
  },
  {
    title: "Conversion Rate",
    value: `${salesData.conversionRate}%`,
    icon: TrendingUp,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    change: "-0.3%",
    positive: false,
  },
  {
    title: "New Customers",
    value: salesData.newCustomers.toLocaleString(),
    icon: Users,
    color: "text-rose-600",
    bgColor: "bg-rose-50",
    change: "+24.8%",
    positive: true,
  },
];

export default function SalesTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-0 shadow-md hover:shadow-lg transition-shadow bg-white">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className={`p-2.5 rounded-xl ${card.bgColor}`}>
                    <card.icon className={`w-5 h-5 ${card.color}`} />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                      card.positive
                        ? "text-emerald-600 bg-emerald-50"
                        : "text-rose-600 bg-rose-50"
                    }`}
                  >
                    {card.positive ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {card.change}
                  </span>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-slate-500 font-medium">{card.title}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1 font-display">
                    {card.value}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-0 shadow-md bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-display font-semibold text-slate-900 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                Revenue Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesOverTime}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="date"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      tickLine={false}
                      axisLine={{ stroke: "#e2e8f0" }}
                    />
                    <YAxis
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      tickLine={false}
                      axisLine={{ stroke: "#e2e8f0" }}
                      tickFormatter={(value) => `$${value / 1000}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "none",
                        borderRadius: "12px",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#10b981"
                      strokeWidth={2.5}
                      fill="url(#revenueGradient)"
                    />
                  </AreaChart>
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
              <CardTitle className="text-lg font-display font-semibold text-slate-900 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-blue-600" />
                Revenue by Channel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueByChannel} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={true} vertical={false} />
                    <XAxis
                      type="number"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      tickLine={false}
                      axisLine={{ stroke: "#e2e8f0" }}
                      tickFormatter={(value) => `$${value / 1000}k`}
                    />
                    <YAxis
                      type="category"
                      dataKey="channel"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                      width={70}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "none",
                        borderRadius: "12px",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]}
                    />
                    <Bar
                      dataKey="revenue"
                      fill="url(#channelGradient)"
                      radius={[0, 6, 6, 0]}
                    />
                    <defs>
                      <linearGradient id="channelGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-display font-semibold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              Top Selling Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-100">
                    <TableHead>Product Name</TableHead>
                    <TableHead>Sales</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Growth</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topSalesProducts.map((product) => (
                    <TableRow
                      key={product.id}
                      className="border-slate-100 hover:bg-slate-50/50"
                      data-testid={`row-sales-${product.id}`}
                    >
                      <TableCell className="font-medium text-slate-900">
                        {product.name}
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold text-slate-900">
                          {product.sales.toLocaleString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold text-emerald-600">
                          ${product.revenue.toLocaleString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={
                            product.growth >= 0
                              ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-50"
                              : "bg-rose-50 text-rose-700 hover:bg-rose-50"
                          }
                        >
                          <span className="flex items-center gap-1">
                            {product.growth >= 0 ? (
                              <ArrowUpRight className="w-3 h-3" />
                            ) : (
                              <ArrowDownRight className="w-3 h-3" />
                            )}
                            {product.growth >= 0 ? "+" : ""}
                            {product.growth}%
                          </span>
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
