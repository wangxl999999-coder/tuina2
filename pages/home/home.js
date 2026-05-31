var mockData = require('../../data/mock.js')

Page({
  data: {
    banners: [],
    stores: [],
    currentBanner: 0,
    locationText: '定位中...'
  },

  onLoad: function() {
    this.loadBanners()
    this.loadStores()
    this.getLocation()
  },

  onShow: function() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
  },

  loadBanners: function() {
    this.setData({ banners: mockData.promotions })
  },

  loadStores: function() {
    var stores = mockData.stores.sort(function(a, b) {
      return a.distance - b.distance
    })
    this.setData({ stores: stores })
  },

  getLocation: function() {
    var that = this
    wx.getLocation({
      type: 'gcj02',
      success: function(res) {
        that.setData({ locationText: '当前位置附近' })
      },
      fail: function() {
        that.setData({ locationText: '北京市朝阳区' })
      }
    })
  },

  onBannerChange: function(e) {
    this.setData({ currentBanner: e.detail.current })
  },

  onBannerTap: function(e) {
    var index = e.currentTarget.dataset.index
    var promotion = this.data.banners[index]
    wx.navigateTo({
      url: '../promotion/promotion?id=' + promotion.id
    })
  },

  onStoreTap: function(e) {
    var storeId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: '../store/store?id=' + storeId
    })
  },

  onCallStore: function(e) {
    var phone = e.currentTarget.dataset.phone
    wx.makePhoneCall({ phoneNumber: phone })
  },

  onQuickNew: function() {
    wx.navigateTo({ url: '../promotion/promotion?id=1' })
  },

  onQuickVoucher: function() {
    wx.navigateTo({ url: '../vouchers/vouchers' })
  },

  onQuickGift: function() {
    wx.switchTab({ url: '../gift/gift' })
  },

  onPullDownRefresh: function() {
    this.loadBanners()
    this.loadStores()
    wx.stopPullDownRefresh()
  }
})
