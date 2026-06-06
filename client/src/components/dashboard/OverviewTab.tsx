import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
} from "recharts";
import {
  Eye,
  MousePointerClick,
  Zap,
  Star,
  Activity,
  Clock,
  TrendingUp,
} from "lucide-react";
import { overviewData, activityOverTime, topProducts } from "@/lib/mockData";
import { format } from "date-fns";

const kpiCards = [
  {
    title: "Total Visits",
    value: overviewData.totalVisits.toLocaleString(),
    icon: Eye,
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
    change: "+12.5%",
  },
  {
    title: "Product Clicks",
    value: overviewData.totalProductClicks.toLocaleString(),
    icon: MousePointerClick,
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600",
    change: "+8.2%",
  },
  {
    title: "Event Actions",
    value: overviewData.totalEventActions.toLocaleString(),
    icon: Zap,
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
    change: "+15.8%",
  },
  {
    title: "Most Clicked",
    value: overviewData.mostClickedProduct,
    icon: Star,
    color: "from-amber-500 to-amber-600",
    bgColor: "bg-amber-50",
    textColor: "text-amber-600",
    subtitle: "Top Product",
  },
  {
    title: "Today's Activity",
    value: overviewData.todayActivityCount.toLocaleString(),
    icon: Activity,
    color: "from-rose-500 to-rose-600",
    bgColor: "bg-rose-50",
    textColor: "text-rose-600",
    change: "+5.3%",
  },
];

type TimeFilter = "today" | "7days" | "30days";

export default function OverviewTab() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("7days");

  const getFilteredData = () => {
    switch (timeFilter) {
      case "today":
        return activityOverTime.slice(-1);
      case "7days":
        return activityOverTime.slice(-7);
      case "30days":
        return activityOverTime;
      default:
        return activityOverTime;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Clock className="w-4 h-4" />
          <span>
            Last updated: {format(new Date(overviewData.lastUpdated), "MMM d, yyyy 'at' h:mm a")}
          </span>
        </div>
        <div className="flex gap-2">
          {[
            { key: "today" as TimeFilter, label: "Today" },
            { key: "7days" as TimeFilter, label: "7 Days" },
            { key: "30days" as TimeFilter, label: "30 Days" },
          ].map((filter) => (
            <Button
              key={filter.key}
              variant={timeFilter === filter.key ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeFilter(filter.key)}
              className={
                timeFilter === filter.key
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "hover:bg-slate-100"
              }
              data-testid={`button-filter-${filter.key}`}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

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
                    <card.icon className={`w-5 h-5 ${card.textColor}`} />
                  </div>
                  {card.change && (
                    <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                      <TrendingUp className="w-3 h-3" />
                      {card.change}
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  <p className="text-sm text-slate-500 font-medium">{card.title}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1 font-display">
                    {card.value}
                  </p>
                  {card.subtitle && (
                    <p className="text-xs text-slate-400 mt-1">{card.subtitle}</p>
                  )}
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
                <Activity className="w-5 h-5 text-blue-600" />
                Activity Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={getFilteredData()}>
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
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "none",
                        borderRadius: "12px",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="visits"
                      stroke="#3b82f6"
                      strokeWidth={2.5}
                      dot={{ fill: "#3b82f6", strokeWidth: 0, r: 4 }}
                      activeDot={{ r: 6, fill: "#3b82f6" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="clicks"
                      stroke="#10b981"
                      strokeWidth={2.5}
                      dot={{ fill: "#10b981", strokeWidth: 0, r: 4 }}
                      activeDot={{ r: 6, fill: "#10b981" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="events"
                      stroke="#8b5cf6"
                      strokeWidth={2.5}
                      dot={{ fill: "#8b5cf6", strokeWidth: 0, r: 4 }}
                      activeDot={{ r: 6, fill: "#8b5cf6" }}
                    />
                  </LineChart>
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
                <Star className="w-5 h-5 text-amber-500" />
                Top 5 Clicked Products
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topProducts} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={true} vertical={false} />
                    <XAxis
                      type="number"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      tickLine={false}
                      axisLine={{ stroke: "#e2e8f0" }}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      tickLine={false}
                      axisLine={false}
                      width={100}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "none",
                        borderRadius: "12px",
                        boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Bar
                      dataKey="clicks"
                      fill="url(#blueGradient)"
                      radius={[0, 6, 6, 0]}
                    />
                    <defs>
                      <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#6366f1" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
