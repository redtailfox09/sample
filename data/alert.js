export const alerts = [
  {
    id: 1,
    name: "RSRP Threshold Rule",
    severity: "Critical",
    fields: [
      { label: "Current Value", value: "95%" },
      { label: "Threshold", value: "> 85%", operator: ">" },
      { label: "Duration", value: "10 min" },
      { label: "Triggered At", value: "2025-11-10 09:45:23" },
      { label: "Alert Channel", value: ["Email", "SMS"] }
    ]
  },
  {
    id: 2,
    name: "Latency Monitor",
    severity: "Warning",
    fields: [
      { label: "Current Value", value: "75%" },
      { label: "Threshold", value: "> 70%", operator: ">" },
      { label: "Duration", value: "5 min" },
      { label: "Triggered At", value: "2025-11-10 09:40:15" },
      { label: "Alert Channel", value: ["Email"] }
    ]
  },
  {
    id: 3,
    name: "Packet Loss Detector",
    severity: "Critical",
    fields: [
      { label: "Current Value", value: "12%" },
      { label: "Threshold", value: "> 10%", operator: ">" },
      { label: "Duration", value: "15 min" },
      { label: "Triggered At", value: "2025-11-10 09:30:48" },
      { label: "Alert Channel", value: ["Email", "Dashboard"] }
    ]
  },
  {
    id: 4,
    name: "CPU Utilization Alert",
    severity: "High",
    fields: [
      { label: "Current Value", value: "88%" },
      { label: "Threshold", value: "> 80%", operator: ">" },
      { label: "Duration", value: "20 min" },
      { label: "Triggered At", value: "2025-11-10 09:25:00" },
      { label: "Alert Channel", value: ["SMS"] }
    ]
  },
  {
    id: 5,
    name: "Memory Usage High",
    severity: "Warning",
    fields: [
      { label: "Current Value", value: "76%" },
      { label: "Threshold", value: "> 70%", operator: ">" },
      { label: "Duration", value: "30 min" },
      { label: "Triggered At", value: "2025-11-10 09:15:33" },
      { label: "Alert Channel", value: ["Email", "Dashboard"] }
    ]
  },
  {
    id: 6,
    name: "Throughput Drop",
    severity: "Critical",
    fields: [
      { label: "Current Value", value: "45 Mbps" },
      { label: "Threshold", value: "< 50 Mbps", operator: "<" },
      { label: "Duration", value: "10 min" },
      { label: "Triggered At", value: "2025-11-10 09:10:12" },
      { label: "Alert Channel", value: ["SMS", "Dashboard"] }
    ]
  },
  {
    id: 7,
    name: "Jitter Threshold Breach",
    severity: "High",
    fields: [
      { label: "Current Value", value: "35 ms" },
      { label: "Threshold", value: "> 30 ms", operator: ">" },
      { label: "Duration", value: "5 min" },
      { label: "Triggered At", value: "2025-11-10 09:05:00" },
      { label: "Alert Channel", value: ["Email"] }
    ]
  },
  {
    id: 8,
    name: "Disk Space Low",
    severity: "Critical",
    fields: [
      { label: "Current Value", value: "92%" },
      { label: "Threshold", value: "> 90%", operator: ">" },
      { label: "Duration", value: "25 min" },
      { label: "Triggered At", value: "2025-11-10 09:00:55" },
      { label: "Alert Channel", value: ["Email", "SMS", "Dashboard"] }
    ]
  },
  {
    id: 9,
    name: "Temperature Spike",
    severity: "High",
    fields: [
      { label: "Current Value", value: "78°C" },
      { label: "Threshold", value: "> 75°C", operator: ">" },
      { label: "Duration", value: "8 min" },
      { label: "Triggered At", value: "2025-11-10 08:55:47" },
      { label: "Alert Channel", value: ["Dashboard"] }
    ]
  },
  {
    id: 10,
    name: "Battery Health Degrade",
    severity: "Warning",
    fields: [
      { label: "Current Value", value: "65%" },
      { label: "Threshold", value: "< 70%", operator: "<" },
      { label: "Duration", value: "1 hr" },
      { label: "Triggered At", value: "2025-11-10 08:50:29" },
      { label: "Alert Channel", value: ["Email"] }
    ]
  }
];
