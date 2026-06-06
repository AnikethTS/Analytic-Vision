export const overviewData = {
  totalVisits: 24859,
  totalProductClicks: 8432,
  totalEventActions: 3247,
  mostClickedProduct: "Premium Plan",
  todayActivityCount: 342,
  lastUpdated: new Date().toISOString(),
};

export const activityOverTime = [
  { date: "Jan 1", visits: 1200, clicks: 450, events: 180 },
  { date: "Jan 2", visits: 1350, clicks: 520, events: 210 },
  { date: "Jan 3", visits: 980, clicks: 380, events: 145 },
  { date: "Jan 4", visits: 1580, clicks: 620, events: 280 },
  { date: "Jan 5", visits: 1420, clicks: 540, events: 230 },
  { date: "Jan 6", visits: 1680, clicks: 680, events: 295 },
  { date: "Jan 7", visits: 1890, clicks: 720, events: 320 },
  { date: "Jan 8", visits: 1750, clicks: 690, events: 290 },
  { date: "Jan 9", visits: 2100, clicks: 850, events: 380 },
  { date: "Jan 10", visits: 1950, clicks: 780, events: 340 },
  { date: "Jan 11", visits: 2250, clicks: 920, events: 410 },
  { date: "Jan 12", visits: 2080, clicks: 870, events: 375 },
  { date: "Jan 13", visits: 2420, clicks: 980, events: 450 },
  { date: "Jan 14", visits: 2580, clicks: 1050, events: 490 },
];

export const topProducts = [
  { name: "Premium Plan", clicks: 2340 },
  { name: "Enterprise Suite", clicks: 1890 },
  { name: "Starter Pack", clicks: 1520 },
  { name: "Pro Tools", clicks: 1280 },
  { name: "Basic Plan", clicks: 980 },
];

export const productsData = [
  { id: 1, name: "Premium Plan", clicks: 2340, percentage: 27.8, lastClicked: "2024-01-14T14:32:00" },
  { id: 2, name: "Enterprise Suite", clicks: 1890, percentage: 22.4, lastClicked: "2024-01-14T13:15:00" },
  { id: 3, name: "Starter Pack", clicks: 1520, percentage: 18.0, lastClicked: "2024-01-14T12:45:00" },
  { id: 4, name: "Pro Tools", clicks: 1280, percentage: 15.2, lastClicked: "2024-01-14T11:20:00" },
  { id: 5, name: "Basic Plan", clicks: 980, percentage: 11.6, lastClicked: "2024-01-14T10:05:00" },
  { id: 6, name: "Add-ons Bundle", clicks: 422, percentage: 5.0, lastClicked: "2024-01-13T18:30:00" },
];

export const eventsData = [
  { id: 1, name: "Enquire Now", count: 892, page: "Pricing Page", lastTriggered: "2024-01-14T15:42:00" },
  { id: 2, name: "WhatsApp Click", count: 654, page: "Contact Page", lastTriggered: "2024-01-14T15:30:00" },
  { id: 3, name: "Phone Call", count: 423, page: "Homepage", lastTriggered: "2024-01-14T14:55:00" },
  { id: 4, name: "Form Submission", count: 789, page: "Contact Page", lastTriggered: "2024-01-14T14:20:00" },
  { id: 5, name: "Download Action", count: 489, page: "Resources Page", lastTriggered: "2024-01-14T13:10:00" },
];

export const eventsOverTime = [
  { date: "Jan 1", enquire: 45, whatsapp: 32, phone: 18, form: 38, download: 22 },
  { date: "Jan 2", enquire: 52, whatsapp: 38, phone: 21, form: 45, download: 28 },
  { date: "Jan 3", enquire: 38, whatsapp: 28, phone: 15, form: 32, download: 19 },
  { date: "Jan 4", enquire: 68, whatsapp: 48, phone: 28, form: 58, download: 35 },
  { date: "Jan 5", enquire: 55, whatsapp: 42, phone: 24, form: 48, download: 30 },
  { date: "Jan 6", enquire: 72, whatsapp: 52, phone: 32, form: 62, download: 38 },
  { date: "Jan 7", enquire: 85, whatsapp: 58, phone: 38, form: 72, download: 45 },
  { date: "Jan 8", enquire: 78, whatsapp: 54, phone: 35, form: 68, download: 42 },
  { date: "Jan 9", enquire: 92, whatsapp: 68, phone: 42, form: 82, download: 52 },
  { date: "Jan 10", enquire: 88, whatsapp: 62, phone: 38, form: 75, download: 48 },
  { date: "Jan 11", enquire: 105, whatsapp: 75, phone: 48, form: 92, download: 58 },
  { date: "Jan 12", enquire: 95, whatsapp: 70, phone: 45, form: 85, download: 55 },
  { date: "Jan 13", enquire: 112, whatsapp: 82, phone: 52, form: 98, download: 62 },
  { date: "Jan 14", enquire: 125, whatsapp: 88, phone: 58, form: 108, download: 68 },
];

export const monthlySummary = {
  month: "January 2024",
  totalVisits: 24859,
  totalClicks: 8432,
  totalEvents: 3247,
  topProduct: "Premium Plan",
  topEvent: "Enquire Now",
  conversionRate: 13.1,
  growthRate: 18.5,
};
