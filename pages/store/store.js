var mockData = require('../../data/mock.js')
var util = require('../../utils/util.js')

Page({
  data: {
    store: null,
    dates: [],
    selectedDate: 0,
    timeSlots: [],
    selectedTime: -1,
    symptoms: [],
    selectedSymptom: 0,
    therapists: [],
    filteredTherapists: []
  },

  onLoad: function(options) {
    var storeId = parseInt(options.id) || 1
    var store = this.findStore(storeId)
    if (!store) {
      store = mockData.stores[0]
    }
    var dates = util.generateDates()
    var symptoms = mockData.symptoms
    var therapists = mockData.therapists.filter(function(t) {
      return t.storeId === storeId
    })
    if (therapists.length === 0) {
      therapists = mockData.therapists
    }
    therapists.forEach(function(t) {
      t.services.forEach(function(s) {
        s.isFree = Math.random() > 0.4
      })
    })
    this.setData({
      store: store,
      dates: dates,
      symptoms: symptoms,
      therapists: therapists,
      filteredTherapists: therapists
    })
    this.generateTimeSlots()
  },

  findStore: function(id) {
    for (var i = 0; i < mockData.stores.length; i++) {
      if (mockData.stores[i].id === id) return mockData.stores[i]
    }
    return null
  },

  generateTimeSlots: function() {
    this.setData({ timeSlots: util.generateTimeSlots(), selectedTime: -1 })
  },

  onDateTap: function(e) {
    var index = e.currentTarget.dataset.index
    var dates = this.data.dates
    for (var i = 0; i < dates.length; i++) {
      dates[i].selected = (i === index)
    }
    this.setData({ dates: dates, selectedDate: index })
    this.generateTimeSlots()
  },

  onTimeTap: function(e) {
    var index = e.currentTarget.dataset.index
    var slot = this.data.timeSlots[index]
    if (!slot.available) {
      wx.showToast({ title: '该时段已被预约', icon: 'none' })
      return
    }
    var timeSlots = this.data.timeSlots
    for (var i = 0; i < timeSlots.length; i++) {
      timeSlots[i].selected = (i === index)
    }
    this.setData({ timeSlots: timeSlots, selectedTime: index })
  },

  onSymptomTap: function(e) {
    var index = e.currentTarget.dataset.index
    var symptomId = this.data.symptoms[index].id
    var filtered = this.data.therapists.filter(function(t) {
      return t.symptomIds.indexOf(symptomId) > -1
    })
    this.setData({ selectedSymptom: index, filteredTherapists: filtered })
  },

  onShowAllSymptom: function() {
    this.setData({ selectedSymptom: -1, filteredTherapists: this.data.therapists })
  },

  onTherapistTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '../therapist-detail/therapist-detail?id=' + id })
  },

  onAddCart: function(e) {
    var therapistId = e.currentTarget.dataset.therapistid
    var serviceId = e.currentTarget.dataset.serviceid
    if (this.data.selectedTime === -1) {
      wx.showToast({ title: '请先选择预约时间', icon: 'none' })
      return
    }
    var therapist = null
    var service = null
    for (var i = 0; i < this.data.therapists.length; i++) {
      if (this.data.therapists[i].id === therapistId) {
        therapist = this.data.therapists[i]
        for (var j = 0; j < therapist.services.length; j++) {
          if (therapist.services[j].id === serviceId) {
            service = therapist.services[j]
            break
          }
        }
        break
      }
    }
    if (!service) return
    var timeSlot = this.data.timeSlots[this.data.selectedTime]
    var date = this.data.dates[this.data.selectedDate]
    var cartItem = {
      id: service.id + '_' + Date.now(),
      storeId: this.data.store.id,
      storeName: this.data.store.name,
      therapistId: therapist.id,
      therapistName: therapist.name,
      serviceId: service.id,
      serviceName: service.name,
      duration: service.duration,
      price: service.price,
      date: date.date,
      time: timeSlot.time
    }
    var app = getApp()
    app.addToCart(cartItem)
    wx.showToast({ title: '已加入购物车', icon: 'success' })
  },

  onCallStore: function() {
    if (this.data.store) {
      wx.makePhoneCall({ phoneNumber: this.data.store.phone })
    }
  }
})
