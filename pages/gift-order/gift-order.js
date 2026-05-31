var mockData = require('../../data/mock.js')

Page({
  data: {
    product: null,
    count: 1,
    totalPrice: 0,
    name: '',
    phone: '',
    address: '',
    remark: ''
  },

  onLoad: function(options) {
    var id = parseInt(options.id) || 50
    var product = null
    for (var i = 0; i < mockData.wellnessProducts.length; i++) {
      if (mockData.wellnessProducts[i].id === id) {
        product = mockData.wellnessProducts[i]
        break
      }
    }
    if (!product) product = mockData.wellnessProducts[0]
    this.setData({ product: product, totalPrice: product.price })
  },

  onCountChange: function(e) {
    var type = e.currentTarget.dataset.type
    var count = this.data.count
    if (type === 'plus') {
      count++
    } else {
      if (count <= 1) return
      count--
    }
    this.setData({ count: count, totalPrice: this.data.product.price * count })
  },

  onNameInput: function(e) {
    this.setData({ name: e.detail.value })
  },

  onPhoneInput: function(e) {
    this.setData({ phone: e.detail.value })
  },

  onAddressInput: function(e) {
    this.setData({ address: e.detail.value })
  },

  onRemarkInput: function(e) {
    this.setData({ remark: e.detail.value })
  },

  onSubmit: function() {
    if (!this.data.name.trim()) {
      wx.showToast({ title: '请输入收货人姓名', icon: 'none' })
      return
    }
    if (!this.data.phone.trim() || !/^1[3-9]\d{9}$/.test(this.data.phone)) {
      wx.showToast({ title: '请输入正确手机号', icon: 'none' })
      return
    }
    if (!this.data.address.trim()) {
      wx.showToast({ title: '请输入收货地址', icon: 'none' })
      return
    }
    wx.showModal({
      title: '确认下单',
      content: '商品：' + this.data.product.name + ' x' + this.data.count + '\n合计：¥' + this.data.totalPrice,
      success: function(res) {
        if (res.confirm) {
          wx.showToast({ title: '下单成功！', icon: 'success' })
          setTimeout(function() {
            wx.navigateBack()
          }, 1500)
        }
      }
    })
  }
})
