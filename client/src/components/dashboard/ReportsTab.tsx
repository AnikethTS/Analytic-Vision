import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  FileSpreadsheet,
  FileText,
  CalendarDays,
  Download,
  TrendingUp,
  Eye,
  MousePointerClick,
  Zap,
  CheckCircle,
} from "lucide-react";
import { monthlySummary, topProducts } from "@/lib/mockData";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default function ReportsTab() {
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: new Date(2024, 0, 1),
    to: new Date(2024, 0, 14),
  });
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  const handleExport = (type: "csv" | "pdf") => {
    setExportStatus(`Generating ${type.toUpperCase()}...`);
    setTimeout(() => {
      setExportStatus(`${type.toUpperCase()} exported successfully!`);
      setTimeout(() => setExportStatus(null), 3000);
    }, 1500);
  };

  const summaryCards = [
    {
      title: "Total Visits",
      value: monthlySummary.totalVisits.toLocaleString(),
      icon: Eye,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Total Clicks",
      value: monthlySummary.totalClicks.toLocaleString(),
      icon: MousePointerClick,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Total Events",
      value: monthlySummary.totalEvents.toLocaleString(),
      icon: Zap,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Conversion Rate",
      value: `${monthlySummary.conversionRate}%`,
      icon: TrendingUp,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "justify-start text-left font-normal min-w-[240px]",
                  !dateRange.from && "text-muted-foreground"
                )}
                data-testid="button-date-range"
              >
                <CalendarDays className="mr-2 h-4 w-4" />
                {dateRange.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "LLL dd, yyyy")} -{" "}
                      {format(dateRange.to, "LLL dd, yyyy")}
                    </>
                  ) : (
                    format(dateRange.from, "LLL dd, yyyy")
                  )
                ) : (
                  <span>Pick a date range</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={dateRange.from}
                selected={dateRange}
                onSelect={(range) =>
                  setDateRange({ from: range?.from, to: range?.to })
                }
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => handleExport("csv")}
            data-testid="button-export-csv"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Export CSV
          </Button>
          <Button
            className="gap-2 bg-blue-600 hover:bg-blue-700"
            onClick={() => handleExport("pdf")}
            data-testid="button-export-pdf"
          >
            <FileText className="w-4 h-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {exportStatus && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex items-center gap-2 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700"
        >
          <CheckCircle className="w-5 h-5" />
          <span className="font-medium">{exportStatus}</span>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-0 shadow-md bg-gradient-to-br from-slate-800 to-slate-900 text-white overflow-hidden">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-display font-bold flex items-center gap-3">
              <div className="p-2 bg-white/10 rounded-lg">
                <FileText className="w-5 h-5" />
              </div>
              Monthly Summary Report
            </CardTitle>
            <p className="text-slate-300 text-sm mt-1">
              {monthlySummary.month} Performance Overview
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {summaryCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
                >
                  <div
                    className={cn("w-10 h-10 rounded-lg flex items-center justify-center mb-3", card.bgColor)}
                  >
                    <card.icon className={cn("w-5 h-5", card.color)} />
                  </div>
                  <p className="text-slate-400 text-xs font-medium">
                    {card.title}
                  </p>
                  <p className="text-2xl font-bold font-display mt-1">
                    {card.value}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                <h4 className="text-sm font-medium text-slate-300 mb-2">
                  Top Performing Product
                </h4>
                <p className="text-xl font-bold font-display">
                  {monthlySummary.topProduct}
                </p>
              </div>
              <div className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                <h4 className="text-sm font-medium text-slate-300 mb-2">
                  Growth Rate
                </h4>
                <p className="text-xl font-bold font-display text-emerald-400">
                  +{monthlySummary.growthRate}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-display font-semibold text-slate-900 flex items-center gap-2">
              <Download className="w-5 h-5 text-blue-600" />
              Report Preview - Top Products Chart
            </CardTitle>
            <p className="text-sm text-slate-500 mt-1">
              This chart will be included in your exported report
            </p>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] p-4 bg-slate-50 rounded-xl">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProducts}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="name"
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
                  <Bar
                    dataKey="clicks"
                    fill="url(#reportGradient)"
                    radius={[6, 6, 0, 0]}
                  />
                  <defs>
                    <linearGradient
                      id="reportGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: "Weekly Report",
            description: "Last 7 days summary",
            icon: CalendarDays,
          },
          {
            title: "Monthly Report",
            description: "Full month analytics",
            icon: FileText,
          },
          {
            title: "Custom Report",
            description: "Select date range",
            icon: FileSpreadsheet,
          },
        ].map((report, index) => (
          <motion.div
            key={report.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <Card className="border-0 shadow-md bg-white hover:shadow-lg transition-all cursor-pointer group">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="p-2.5 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors">
                    <report.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <Download className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mt-4 font-display">
                  {report.title}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  {report.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
