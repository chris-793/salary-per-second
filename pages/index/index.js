// pages/index/index.js
Page({
  data: {
    monthlySalary: '',
    salaryPerSecond: 0,
    earnedAmount: 0,
    isRunning: false,
    workDaysPerMonth: 22,
    workHoursPerDay: 8
  },

  // 输入月薪
  onSalaryInput(e) {
    const value = e.detail.value
    this.setData({ monthlySalary: value })
    this.calculateSalaryPerSecond()
  },

  // 计算每秒薪资
  calculateSalaryPerSecond() {
    const { monthlySalary, workDaysPerMonth, workHoursPerDay } = this.data
    const salary = parseFloat(monthlySalary) || 0
    
    // 每月工作秒数 = 工作天数 × 每天工作小时 × 3600秒
    const workSecondsPerMonth = workDaysPerMonth * workHoursPerDay * 3600
    
    // 每秒薪资
    const salaryPerSecond = salary / workSecondsPerMonth
    
    this.setData({ 
      salaryPerSecond: salaryPerSecond.toFixed(6)
    })
  },

  // 开始计时
  startTimer() {
    if (this.data.isRunning) return
    if (!this.data.monthlySalary || parseFloat(this.data.monthlySalary) <= 0) {
      wx.showToast({ title: '请先输入月薪', icon: 'none' })
      return
    }
    
    this.setData({ isRunning: true, earnedAmount: 0 })
    
    this.timer = setInterval(() => {
      const earned = parseFloat(this.data.earnedAmount) + parseFloat(this.data.salaryPerSecond)
      this.setData({ earnedAmount: earned.toFixed(4) })
    }, 1000)
  },

  // 暂停计时
  pauseTimer() {
    this.setData({ isRunning: false })
    if (this.timer) {
      clearInterval(this.timer)
      this.timer = null
    }
  },

  // 重置
  resetTimer() {
    this.pauseTimer()
    this.setData({ earnedAmount: 0 })
  },

  onUnload() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  }
})
