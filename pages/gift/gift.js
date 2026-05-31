var mockData = require('../../data/mock.js')

Page({
  data: {
    activeTab: 'project',
    giftCards: [],
    eGiftCards: [],
    wellnessProducts: []
  },

  onLoad: function() {
    this.setData({
      giftCards: mockData.giftCards,
      eGiftCards: mockData.eGiftCards,
      wellnessProducts: mockData.wellnessProducts
    })
  },

  onShow: function() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
  },

  onTabChange: function(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab })
  },

  onGiftCardTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.showModal({
      title: '购买礼卡',
      content: '确认购买此礼卡？购买后可赠送好友使用。',
      success: function(res) {
        if (res.confirm) {
          wx.showToast({ title: '购买成功！', icon: 'success' })
        }
      }
    })
  },

  onEGiftCardTap: function(e) {
    var id = e.currentTarget.dataset.id
    var card = null
    for (var i = 0; i < this.data.eGiftCards.length; i++) {
      if (this.data.eGiftCards[i].id === id) {
        card = this.data.eGiftCards[i]
        break
      }
    }
    if (!card) return
    wx.showModal({
      title: '购买电子礼卡',
      content: '确认购买' + card.name + '？售价¥' + card.price,
      success: function(res) {
        if (res.confirm) {
          wx.showToast({ title: '购买成功！', icon: 'success' })
        }
      }
    })
  },

  onProductTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.navigateTo({ url: '../gift-order/gift-order?id=' + id })
  }
})
