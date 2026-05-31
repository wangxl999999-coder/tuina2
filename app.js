App({
  globalData: {
    userInfo: null,
    cartItems: [],
    phone: '',
    token: ''
  },

  onLaunch() {
    var cartItems = wx.getStorageSync('cartItems') || []
    this.globalData.cartItems = cartItems
    var userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
      this.globalData.phone = userInfo.phone || ''
    }
  },

  addToCart(item) {
    var cart = this.globalData.cartItems
    var existIndex = -1
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === item.id && cart[i].storeId === item.storeId) {
        existIndex = i
        break
      }
    }
    if (existIndex > -1) {
      cart[existIndex].count = (cart[existIndex].count || 1) + 1
    } else {
      item.count = 1
      cart.push(item)
    }
    this.globalData.cartItems = cart
    wx.setStorageSync('cartItems', cart)
  },

  removeFromCart(id) {
    var cart = this.globalData.cartItems
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id) {
        cart.splice(i, 1)
        break
      }
    }
    this.globalData.cartItems = cart
    wx.setStorageSync('cartItems', cart)
  },

  clearCart() {
    this.globalData.cartItems = []
    wx.setStorageSync('cartItems', [])
  },

  getCartCount() {
    var cart = this.globalData.cartItems
    var count = 0
    for (var i = 0; i < cart.length; i++) {
      count += (cart[i].count || 1)
    }
    return count
  },

  setUserInfo(info) {
    this.globalData.userInfo = info
    this.globalData.phone = info.phone || ''
    wx.setStorageSync('userInfo', info)
  },

  isLoggedIn() {
    return !!this.globalData.userInfo
  }
})
