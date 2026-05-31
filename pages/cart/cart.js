var app = getApp()

Page({
  data: {
    cartItems: [],
    totalPrice: 0,
    allSelected: true,
    isEmpty: true
  },

  onShow: function() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
    this.loadCart()
  },

  loadCart: function() {
    var cart = app.globalData.cartItems
    var totalPrice = 0
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].selected !== false) {
        totalPrice += cart[i].price * (cart[i].count || 1)
      }
    }
    this.setData({
      cartItems: cart,
      totalPrice: totalPrice,
      isEmpty: cart.length === 0
    })
  },

  onSelectItem: function(e) {
    var index = e.currentTarget.dataset.index
    var cart = this.data.cartItems
    cart[index].selected = cart[index].selected === false ? true : false
    this.updateCart(cart)
  },

  onSelectAll: function() {
    var cart = this.data.cartItems
    var allSelected = this.data.allSelected
    for (var i = 0; i < cart.length; i++) {
      cart[i].selected = !allSelected
    }
    this.updateCart(cart)
  },

  onCountChange: function(e) {
    var index = e.currentTarget.dataset.index
    var type = e.currentTarget.dataset.type
    var cart = this.data.cartItems
    if (type === 'plus') {
      cart[index].count = (cart[index].count || 1) + 1
    } else {
      if ((cart[index].count || 1) <= 1) {
        this.onDeleteItem(e)
        return
      }
      cart[index].count = (cart[index].count || 1) - 1
    }
    this.updateCart(cart)
  },

  onDeleteItem: function(e) {
    var index = e.currentTarget.dataset.index
    var cart = this.data.cartItems
    var id = cart[index].id
    app.removeFromCart(id)
    this.loadCart()
  },

  updateCart: function(cart) {
    var totalPrice = 0
    var allSelected = true
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].selected !== false) {
        totalPrice += cart[i].price * (cart[i].count || 1)
      } else {
        allSelected = false
      }
    }
    app.globalData.cartItems = cart
    wx.setStorageSync('cartItems', cart)
    this.setData({
      cartItems: cart,
      totalPrice: totalPrice,
      allSelected: allSelected
    })
  },

  onGoShopping: function() {
    wx.switchTab({ url: '../home/home' })
  },

  onCheckout: function() {
    var selectedItems = []
    for (var i = 0; i < this.data.cartItems.length; i++) {
      if (this.data.cartItems[i].selected !== false) {
        selectedItems.push(this.data.cartItems[i])
      }
    }
    if (selectedItems.length === 0) {
      wx.showToast({ title: '请选择项目', icon: 'none' })
      return
    }
    wx.showModal({
      title: '确认预约',
      content: '共' + selectedItems.length + '个项目，合计¥' + this.data.totalPrice,
      success: function(res) {
        if (res.confirm) {
          app.clearCart()
          wx.showToast({ title: '预约成功！', icon: 'success' })
          setTimeout(function() {
            wx.switchTab({ url: '../mine/mine' })
          }, 1500)
        }
      }
    })
  }
})
