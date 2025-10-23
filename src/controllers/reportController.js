const si = require("systeminformation");
let metricHistory = [];
let alerts = [];

exports.summary = async (req, res) => {
  const cpu = await si.currentLoad();
  const mem = await si.mem();

  const cpuUsage = cpu.currentLoad.toFixed(2);
  const memUsage = ((mem.active / mem.total) * 100).toFixed(2);

  metricHistory.push({ cpuUsage, memUsage });
  if (metricHistory.length > 10) metricHistory.shift();

  const avgCPU = (
    metricHistory.reduce((a, b) => a + parseFloat(b.cpuUsage), 0) /
    metricHistory.length
  ).toFixed(2);
  const avgMem = (
    metricHistory.reduce((a, b) => a + parseFloat(b.memUsage), 0) /
    metricHistory.length
  ).toFixed(2);

  const cpuAlerts = alerts.filter((a) => a.type === "CPU").length;
  const memAlerts = alerts.filter((a) => a.type === "Memory").length;

  res.json({
    totalAlerts: alerts.length,
    breakdown: { CPU: cpuAlerts, Memory: memAlerts },
    lastAlerts: alerts.slice(-5),
    avgCPU,
    avgMem,
  });
};
