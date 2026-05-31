var mockData = require('../../data/mock.js')

Page({
  data: {
    promotion: null,
    vouchers: []
  },

  onLoad: function(options) {
    var id = parseInt(options.id) || 1
    var promotion = null
    for (var i = 0; i < mockData.promotions.length; i++) {
      if (mockData.promotions[i].id === id) {
        promotion = mockData.promotions[i]
        break
      }
    }
    if (!promotion) promotion = mockData.promotions[0]
    this.setData({ promotion: promotion, vouchers: promotion.vouchers || [] })
  },

  onClaimVoucher: function(e) {
    var id = e.currentTarget.dataset.id
    wx.showToast({ title: '领取成功！', icon: 'success' })
  },

  onBookNow: function() {
    var storeId = this.data.promotion.storeId
    wx.navigateTo({ url: '../store/store?id=' + storeId })
  }
})
