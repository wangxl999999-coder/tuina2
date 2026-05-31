var mockData = require('../../data/mock.js')

Page({
  data: {
    orders: [],
    activeTab: 'all',
    tabs: [
      { key: 'all', name: '全部' },
      { key: 'pending', name: '待服务' },
      { key: 'completed', name: '已完成' },
      { key: 'cancelled', name: '已取消' }
    ]
  },

  onLoad: function() {
    this.setData({ orders: mockData.projectOrders })
  },

  onTabChange: function(e) {
    var key = e.currentTarget.dataset.key
    var filtered = key === 'all' ? mockData.projectOrders : mockData.projectOrders.filter(function(o) { return o.status === key })
    this.setData({ activeTab: key, orders: filtered })
  },

  onOrderTap: function(e) {
    var id = e.currentTarget.dataset.id
    wx.showModal({
      title: '订单详情',
      content: '订单号：' + id,
      showCancel: false
    })
  },

  onRebook: function(e) {
    var storeName = e.currentTarget.dataset.store
    wx.switchTab({ url: '../home/home' })
  }
})
