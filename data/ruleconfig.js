export const ruleConfig = {
  categories: ["Performance", "Availability", "Security", "Database", "Network"],
  severities: ["Critical", "High", "Warning", "Normal"],
  kpiMetrics: [
    "CPU Usage",
    "Memory Utilization",
    "Disk I/O",
    "Response Time",
    "Network Latency",
  ],
  operators: ["=", ">", "<", ">=", "<=", "!="],
  technologies: ["4G", "5G"],

  markets: ["US", "EU"],

  vendors: ["Nokia", "Ericsson", "Huawei", "Samsung"],

  nodeTypes: ["eNodeB", "gNodeB"],

  engineeringActions: ["Restart", "Alert", "Optimize"],
};
