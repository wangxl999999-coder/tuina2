var app = getApp()

Page({
  data: {
    userInfo: null,
    isLogged: false,
    menuList: [
      { id: 'orders', icon: '📋', name: '项目订单', arrow: true },
      { id: 'gift-orders', icon: '🎁', name: '好礼订单', arrow: true },
      { id: 'vouchers', icon: '🎫', name: '我的券包', arrow: true },
      { id: 'invite', icon: '🤝', name: '邀请有奖', arrow: true },
      { id: 'customer-service', icon: '📞', name: '联系客服', arrow: true },
      { id: 'about', icon: 'ℹ️', name: '关于我们', arrow: true }
    ]
  },

  onShow: function() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 })
    }
    var userInfo = app.globalData.userInfo
    this.setData({
      userInfo: userInfo,
      isLogged: !!userInfo
    })
  },

  onLoginTap: function() {
    wx.navigateTo({ url: '../login/login' })
  },

  onMenuTap: function(e) {
    var id = e.currentTarget.dataset.id
    if (!this.data.isLogged && id !== 'about' && id !== 'customer-service') {
      wx.showToast({ title: '请先登录', icon: 'none' })
      setTimeout(function() {
        wx.navigateTo({ url: '../login/login' })
      }, 1000)
      return
    }
    if (id === 'customer-service') {
      wx.makePhoneCall({ phoneNumber: '400-888-6666' })
      return
    }
    wx.navigateTo({ url: '../' + id + '/' + id })
  },

  onAvatarTap: function() {
    if (!this.data.isLogged) {
      this.onLoginTap()
    }
  }
})
