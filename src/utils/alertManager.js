let alerts = [];

exports.addAlert = (type, value) => {
  alerts.push({ type, value, time: new Date().toISOString() });
};

exports.getAlerts = () => alerts;
