import { createWidget, widget, prop, align } from '@zos/ui'
import { localStorage } from '@zos/storage'
import { back, push } from '@zos/router'
import { STORAGE_KEYS } from '../../utils/constants'

Page({
  build() {
    const scrW = 480
    const scrH = 480

    let customWorkouts = []
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.customWorkouts)
      if (saved) customWorkouts = JSON.parse(saved)
    } catch (e) {}

    createWidget(widget.TEXT, {
      x: 0, y: 10, w: scrW, h: 25,
      color: 0xffffff, text_size: 16, align_h: align.CENTER_H,
      text: '管理动作 (' + customWorkouts.length + ')'
    })

    // 添加按钮
    createWidget(widget.BUTTON, {
      x: 75, y: 75, w: scrW - 150, h: 40, radius: 20,
      normal_color: 0x003366, press_color: 0x114477,
      text: '＋ 添加新动作', text_size: 14, color: 0x00ffff,
      click_func: () => push({ url: 'page/add-workout/index' })
    })

    // 自定义动作列表（缩窄，删除按钮内移）
    const startY = 125
    const itemH = 38
    const gap = 3
    const maxVisible = Math.floor((scrH - 150 - startY) / (itemH + gap))

    for (let i = 0; i < Math.min(customWorkouts.length, maxVisible); i++) {
      const y = startY + i * (itemH + gap)
      const data = customWorkouts[i]

      ;((idx, w) => {
        createWidget(widget.BUTTON, {
          x: 50, y: y, w: scrW - 130, h: itemH, radius: 8,
          normal_color: 0x222222, press_color: 0x444444,
          text: w.name, text_size: 12, color: 0xffffff
        })

        createWidget(widget.BUTTON, {
          x: scrW - 75, y: y, w: 60, h: itemH, radius: 8,
          normal_color: 0x660000, press_color: 0x880000,
          text: '删除', text_size: 12, color: 0xff6666,
          click_func: () => {
            customWorkouts.splice(idx, 1)
            localStorage.setItem(STORAGE_KEYS.customWorkouts, JSON.stringify(customWorkouts))
            back()
          }
        })
      })(i, data)
    }

    // 返回按钮（上移避开底部狭窄区域）
    createWidget(widget.BUTTON, {
      x: 120, y: 395, w: 240, h: 36, radius: 18,
      normal_color: 0x444444, press_color: 0x666666,
      text: '返回', text_size: 16, color: 0xffffff,
      click_func: () => back()
    })
  }
})
