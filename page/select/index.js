import { createWidget, widget, prop, align } from '@zos/ui'
import { localStorage } from '@zos/storage'
import { push, replace } from '@zos/router'
import { PRESET_WORKOUTS, STORAGE_KEYS } from '../../utils/constants'

let setsWidget
let targetSets = 5

Page({
  build() {
    const scrW = 480
    const scrH = 480

    const savedSets = localStorage.getItem(STORAGE_KEYS.targetSet)
    if (savedSets) targetSets = parseInt(savedSets)

    let customWorkouts = []
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.customWorkouts)
      if (saved) customWorkouts = JSON.parse(saved)
    } catch (e) {}

    const items = [
      ...PRESET_WORKOUTS.map((w, i) => ({ name: w.name, idx: i })),
      ...customWorkouts.map((w, i) => ({ name: w.name, idx: PRESET_WORKOUTS.length + i })),
      { name: '管理动作', idx: -1 }
    ]

    createWidget(widget.TEXT, {
      x: 0, y: 8, w: scrW, h: 22,
      color: 0xffffff, text_size: 15, align_h: align.CENTER_H,
      text: '选择动作'
    })

    // 目标组数设置
    createWidget(widget.BUTTON, {
      x: 115, y: 55, w: 34, h: 36, radius: 18,
      normal_color: 0x333333, press_color: 0x555555,
      text: '<', text_size: 16, color: 0xffffff,
      click_func: () => {
        if (targetSets > 1) targetSets--
        localStorage.setItem(STORAGE_KEYS.targetSet, targetSets)
        setsWidget.setProperty(prop.MORE, { text: targetSets + ' 组' })
      }
    })

    setsWidget = createWidget(widget.TEXT, {
      x: 165, y: 57, w: 150, h: 32,
      color: 0x00ff00, text_size: 17, align_h: align.CENTER_H,
      text: targetSets + ' 组'
    })

    createWidget(widget.BUTTON, {
      x: scrW - 149, y: 55, w: 34, h: 36, radius: 18,
      normal_color: 0x333333, press_color: 0x555555,
      text: '>', text_size: 16, color: 0xffffff,
      click_func: () => {
        if (targetSets < 20) targetSets++
        localStorage.setItem(STORAGE_KEYS.targetSet, targetSets)
        setsWidget.setProperty(prop.MORE, { text: targetSets + ' 组' })
      }
    })

    // 动作列表（缩窄避开圆边）
    const startY = 105
    const itemH = 38
    const gap = 3
    const maxVisible = Math.floor((scrH - 85 - startY) / (itemH + gap))

    for (let i = 0; i < Math.min(items.length, maxVisible); i++) {
      const y = startY + i * (itemH + gap)
      const data = items[i]

      ;((d) => {
        createWidget(widget.BUTTON, {
          x: 45, y: y, w: scrW - 90, h: itemH, radius: 8,
          normal_color: d.idx === -1 ? 0x003366 : 0x222222,
          press_color: 0x555555,
          text: d.name,
          text_size: 13,
          color: 0xffffff,
          click_func: () => {
            if (d.idx === -1) {
              push({ url: 'page/manage/index' })
            } else {
              localStorage.setItem(STORAGE_KEYS.currentWorkout, d.idx)
              localStorage.setItem(STORAGE_KEYS.currentSet, 0)
              replace({ url: 'page/workout/index' })
            }
          }
        })
      })(data)
    }

    // 返回（上移避开底部狭窄区域）
    createWidget(widget.BUTTON, {
      x: 125, y: 400, w: 230, h: 34, radius: 17,
      normal_color: 0x444444, press_color: 0x666666,
      text: '返回训练', text_size: 14, color: 0xffffff,
      click_func: () => push({ url: 'page/workout/index' })
    })
  }
})
