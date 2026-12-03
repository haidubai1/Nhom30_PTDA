const env = require('../config/env');

// Chặn cả truy cập trực tiếp URL, không chỉ ẩn nút trên giao diện.
function minVersion(version) {
  return (req, res, next) => {
    if (env.appVersion >= version) return next();
    return res.status(404).render('errors/404', { title: 'Chức năng chưa có trong phiên bản này' });
  };
}

module.exports = { minVersion };
