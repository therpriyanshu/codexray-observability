const si = require("systeminformation");
const alertManager = require("../utils/alertManager");

exports.collectMetrics = async (req, res) => {
  const cpu = await si.currentLoad();
  const mem = await si.mem();

  const cpuUsage = parseFloat(cpu.currentLoad.toFixed(2));
  const memUsage = parseFloat(((mem.active / mem.total) * 100).toFixed(2));

  if (cpuUsage > 80) alertManager.addAlert("CPU", cpuUsage);
  if (memUsage > 75) alertManager.addAlert("Memory", memUsage);

  console.log("Alerts array:", alertManager.getAlerts());

  res.json({
    avgCPU: cpuUsage,
    avgMem: memUsage,
    lastAlerts: alertManager.getAlerts(),
    totalAlerts: alertManager.getAlerts().length,
    breakdown: {
      CPU: cpuUsage,
      Memory: memUsage,
    },
  });
};
