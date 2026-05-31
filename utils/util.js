function formatTime(date) {
  var year = date.getFullYear()
  var month = date.getMonth() + 1
  var day = date.getDate()
  var hour = date.getHours()
  var minute = date.getMinutes()
  var second = date.getSeconds()
  return [year, month, day].map(formatNumber).join('/') + ' ' + [hour, minute, second].map(formatNumber).join(':')
}

function formatNumber(n) {
  n = n.toString()
  return n[1] ? n : '0' + n
}

function generateTimeSlots() {
  var slots = []
  for (var h = 9; h <= 21; h++) {
    slots.push({ time: formatNumber(h) + ':00', available: Math.random() > 0.3 })
    slots.push({ time: formatNumber(h) + ':30', available: Math.random() > 0.3 })
  }
  return slots
}

function generateDates() {
  var dates = []
  var today = new Date()
  for (var i = 0; i < 7; i++) {
    var d = new Date(today)
    d.setDate(d.getDate() + i)
    var weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    dates.push({
      date: d.getFullYear() + '-' + formatNumber(d.getMonth() + 1) + '-' + formatNumber(d.getDate()),
      day: d.getDate(),
      week: i === 0 ? '今天' : (i === 1 ? '明天' : weekDays[d.getDay()]),
      selected: i === 0
    })
  }
  return dates
}

function calcDistance(lat1, lng1, lat2, lng2) {
  var radLat1 = lat1 * Math.PI / 180.0
  var radLat2 = lat2 * Math.PI / 180.0
  var a = radLat1 - radLat2
  var b = lng1 * Math.PI / 180.0 - lng2 * Math.PI / 180.0
  var s = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(a / 2), 2) + Math.cos(radLat1) * Math.cos(radLat2) * Math.pow(Math.sin(b / 2), 2)))
  s = s * 6378.137
  s = Math.round(s * 10000) / 10000
  return s.toFixed(1)
}

function validatePhone(phone) {
  return /^1[3-9]\d{9}$/.test(phone)
}

module.exports = {
  formatTime: formatTime,
  formatNumber: formatNumber,
  generateTimeSlots: generateTimeSlots,
  generateDates: generateDates,
  calcDistance: calcDistance,
  validatePhone: validatePhone
}
