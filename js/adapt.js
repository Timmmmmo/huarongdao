/**
 * 抖音小游戏适配器
 * 用于处理不同平台的API差异
 */

// 抖音小游戏API适配
const tt = {
  // 创建画布
  createCanvas: function() {
    return wx.createCanvas();
  },
  
  // 触摸事件
  onTouchStart: function(callback) {
    wx.onTouchStart(callback);
  },
  
  onTouchMove: function(callback) {
    wx.onTouchMove(callback);
  },
  
  onTouchEnd: function(callback) {
    wx.onTouchEnd(callback);
  },
  
  // 显示模态框
  showModal: function(options) {
    wx.showModal(options);
  },
  
  // 显示提示
  showToast: function(options) {
    wx.showToast(options);
  },
  
  // 显示加载
  showLoading: function(options) {
    wx.showLoading(options);
  },
  
  // 隐藏加载
  hideLoading: function() {
    wx.hideLoading();
  },
  
  // 设置数据存储
  setStorage: function(options) {
    wx.setStorage(options);
  },
  
  // 获取数据存储
  getStorage: function(options) {
    wx.getStorage(options);
  },
  
  // 振动
  vibrateShort: function() {
    wx.vibrateShort();
  },
  
  vibrateLong: function() {
    wx.vibrateLong();
  },
  
  // 广告相关
  createRewardedVideoAd: function(options) {
    return wx.createRewardedVideoAd(options);
  },
  
  // 分享
  shareAppMessage: function(options) {
    wx.shareAppMessage(options);
  }
};

// 导出
if (typeof module !== 'undefined' && module.exports) {
  module.exports = tt;
}
