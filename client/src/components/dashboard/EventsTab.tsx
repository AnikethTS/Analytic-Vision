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
} from "recharts";
import {
  MessageCircle,
  Phone,
  FileText,
  Download,
  HelpCircle,
  Zap,
} from "lucide-react";
import { eventsData, eventsOverTime } from "@/lib/mockData";
import { format } from "date-fns";

const eventIcons: { [key: string]: React.ElementType } = {
  "Enquire Now": HelpCircle,
  "WhatsApp Click": MessageCircle,
  "Phone Call": Phone,
  "Form Submission": FileText,
  "Download Action": Download,
};

const eventColors: { [key: string]: string } = {
  "Enquire Now": "#3b82f6",
  "WhatsApp Click": "#10b981",
  "Phone Call": "#8b5cf6",
  "Form Submission": "#f59e0b",
  "Download Action": "#ef4444",
};

export default function EventsTab() {
  const totalEvents = eventsData.reduce((sum, e) => sum + e.count, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {eventsData.map((event, index) => {
          const Icon = eventIcons[event.name] || Zap;
          const color = eventColors[event.name] || "#6366f1";

          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-md bg-white hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${color}15` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <p className="text-xs text-slate-500 font-medium truncate">
                    {event.name}
                  </p>
                  <p className="text-xl font-bold text-slate-900 font-display mt-1">
                    {event.count.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {((event.count / totalEvents) * 100).toFixed(1)}% of total
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-0 shadow-md bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-display font-semibold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600" />
              Event Tracking Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-100">
                    <TableHead>Event Name</TableHead>
                    <TableHead>Total Count</TableHead>
                    <TableHead>Page Name</TableHead>
                    <TableHead>Last Triggered</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {eventsData.map((event) => {
                    const Icon = eventIcons[event.name] || Zap;
                    const color = eventColors[event.name] || "#6366f1";

                    return (
                      <TableRow
                        key={event.id}
                        className="border-slate-100 hover:bg-slate-50/50"
                        data-testid={`row-event-${event.id}`}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center"
                              style={{ backgroundColor: `${color}15` }}
                            >
                              <Icon className="w-4 h-4" style={{ color }} />
                            </div>
                            <span className="font-medium text-slate-900">
                              {event.name}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold text-slate-900">
                            {event.count.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className="bg-slate-100 text-slate-700 hover:bg-slate-100"
                          >
                            {event.page}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-500">
                          {format(
                            new Date(event.lastTriggered),
                            "MMM d, h:mm a"
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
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
                Events Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={eventsOverTime}>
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
                      dataKey="enquire"
                      name="Enquire Now"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="whatsapp"
                      name="WhatsApp"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="phone"
                      name="Phone"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="form"
                      name="Form"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="download"
                      name="Download"
                      stroke="#ef4444"
                      strokeWidth={2}
                      dot={false}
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
              <CardTitle className="text-lg font-display font-semibold text-slate-900">
                Event Type Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={eventsOverTime.slice(-7)}>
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
                    <Bar
                      dataKey="enquire"
                      name="Enquire"
                      stackId="a"
                      fill="#3b82f6"
                    />
                    <Bar
                      dataKey="whatsapp"
                      name="WhatsApp"
                      stackId="a"
                      fill="#10b981"
                    />
                    <Bar
                      dataKey="phone"
                      name="Phone"
                      stackId="a"
                      fill="#8b5cf6"
                    />
                    <Bar
                      dataKey="form"
                      name="Form"
                      stackId="a"
                      fill="#f59e0b"
                    />
                    <Bar
                      dataKey="download"
                      name="Download"
                      stackId="a"
                      fill="#ef4444"
                      radius={[6, 6, 0, 0]}
                    />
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
