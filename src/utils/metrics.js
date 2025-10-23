const si = require("systeminformation");

exports.getCpuUsage = async () => {
  const load = await si.currentLoad();
  return load.currentLoad.toFixed(2);
};

exports.getMemoryUsage = async () => {
  const mem = await si.mem();
  return ((mem.active / mem.total) * 100).toFixed(2);
};
