var mockData = require('../../data/mock.js')

Page({
  data: {
    therapist: null,
    reviews: [],
    activeTab: 'intro'
  },

  onLoad: function(options) {
    var id = parseInt(options.id) || 1
    var therapist = null
    for (var i = 0; i < mockData.therapists.length; i++) {
      if (mockData.therapists[i].id === id) {
        therapist = mockData.therapists[i]
        break
      }
    }
    if (!therapist) therapist = mockData.therapists[0]
    var reviews = mockData.reviews.filter(function(r) {
      return r.therapistId === id
    })
    var symptomsMap = {}
    for (var s = 0; s < mockData.symptoms.length; s++) {
      symptomsMap[mockData.symptoms[s].id] = mockData.symptoms[s].name
    }
    this.setData({ therapist: therapist, reviews: reviews, symptoms: symptomsMap })
  },

  onTabChange: function(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab })
  },

  onBookService: function(e) {
    var svcId = e.currentTarget.dataset.id
    var therapist = this.data.therapist
    var service = null
    for (var i = 0; i < therapist.services.length; i++) {
      if (therapist.services[i].id === svcId) {
        service = therapist.services[i]
        break
      }
    }
    if (!service) return
    var app = getApp()
    var store = mockData.stores[0]
    var cartItem = {
      id: service.id + '_' + Date.now(),
      storeId: therapist.storeId || store.id,
      storeName: store.name,
      therapistId: therapist.id,
      therapistName: therapist.name,
      serviceId: service.id,
      serviceName: service.name,
      duration: service.duration,
      price: service.price,
      date: '请选择日期',
      time: '请选择时间'
    }
    app.addToCart(cartItem)
    wx.showToast({ title: '已加入购物车', icon: 'success' })
  }
})
