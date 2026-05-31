var app = getApp()
var util = require('../../utils/util.js')

Page({
  data: {
    phone: '',
    code: '',
    countdown: 0,
    isCounting: false,
    agreed: false
  },

  onPhoneInput: function(e) {
    this.setData({ phone: e.detail.value })
  },

  onCodeInput: function(e) {
    this.setData({ code: e.detail.value })
  },

  onAgreementChange: function() {
    this.setData({ agreed: !this.data.agreed })
  },

  onSendCode: function() {
    if (this.data.isCounting) return
    if (!util.validatePhone(this.data.phone)) {
      wx.showToast({ title: '请输入正确手机号', icon: 'none' })
      return
    }
    this.setData({ countdown: 60, isCounting: true })
    this.startCountdown()
    wx.showToast({ title: '验证码已发送', icon: 'success' })
  },

  startCountdown: function() {
    var that = this
    if (that.data.countdown <= 0) {
      that.setData({ isCounting: false, countdown: 0 })
      return
    }
    setTimeout(function() {
      that.setData({ countdown: that.data.countdown - 1 })
      that.startCountdown()
    }, 1000)
  },

  onLogin: function() {
    if (!util.validatePhone(this.data.phone)) {
      wx.showToast({ title: '请输入正确手机号', icon: 'none' })
      return
    }
    if (!this.data.code || this.data.code.length < 4) {
      wx.showToast({ title: '请输入验证码', icon: 'none' })
      return
    }
    if (!this.data.agreed) {
      wx.showToast({ title: '请同意用户协议', icon: 'none' })
      return
    }
    wx.showLoading({ title: '登录中...' })
    var that = this
    setTimeout(function() {
      wx.hideLoading()
      var userInfo = {
        phone: that.data.phone,
        nickname: '推拿爱好者',
        avatar: ''
      }
      app.setUserInfo(userInfo)
      wx.showToast({ title: '登录成功', icon: 'success' })
      setTimeout(function() {
        wx.navigateBack()
      }, 1000)
    }, 1000)
  },

  onPrivacyTap: function() {
    wx.showModal({
      title: '用户隐私协议',
      content: '我们重视您的隐私保护。您的手机号仅用于身份验证，不会向第三方泄露。',
      showCancel: false
    })
  }
})
