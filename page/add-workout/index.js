import { createWidget, widget, prop, align } from '@zos/ui'
import { localStorage } from '@zos/storage'
import { back } from '@zos/router'
import { STORAGE_KEYS } from '../../utils/constants'

let nameWidget, hintWidget
let workoutName = '新动作'
let workoutHint = '注意动作标准'

Page({
  build() {
    const scrW = 480
    const scrH = 480

    createWidget(widget.TEXT, {
      x: 0, y: 15, w: scrW, h: 28,
      color: 0xffffff, text_size: 18, align_h: align.CENTER_H,
      text: '添加新动作'
    })

    createWidget(widget.TEXT, {
      x: 85, y: 65, w: scrW - 170, h: 20,
      color: 0x888888, text_size: 12, align_h: align.CENTER_H,
      text: '动作名称'
    })

    nameWidget = createWidget(widget.TEXT, {
      x: 85, y: 88, w: scrW - 170, h: 40,
      color: 0xffcc00, text_size: 18, align_h: align.CENTER_H,
      text: workoutName
    })

    const presetNames = ['杠铃弯举', '三头下压', '腿举', '罗马尼亚硬拉', '平板支撑', '哑铃飞鸟', '坐姿划船', '腿弯举', '小腿提踵', '腹肌卷腹']
    let nameIdx = 0

    createWidget(widget.BUTTON, {
      x: 85, y: 88, w: scrW - 170, h: 40, radius: 20,
      normal_color: 0x222222, press_color: 0x444444,
      text: '', color: 0xffffff,
      click_func: () => {
        nameIdx = (nameIdx + 1) % presetNames.length
        workoutName = presetNames[nameIdx]
        nameWidget.setProperty(prop.MORE, { text: workoutName })
      }
    })

    createWidget(widget.TEXT, {
      x: 85, y: 140, w: scrW - 170, h: 20,
      color: 0x888888, text_size: 12, align_h: align.CENTER_H,
      text: '动作提示'
    })

    hintWidget = createWidget(widget.TEXT, {
      x: 85, y: 163, w: scrW - 170, h: 40,
      color: 0x00ff00, text_size: 14, align_h: align.CENTER_H,
      text: workoutHint
    })

    const presetHints = ['注意动作标准', '控制速度，不要借力', '保持呼吸节奏', '核心收紧', '全程控制', '感受目标肌肉发力', '不要锁死关节', '保持身体稳定']
    let hintIdx = 0

    createWidget(widget.BUTTON, {
      x: 85, y: 163, w: scrW - 170, h: 40, radius: 20,
      normal_color: 0x222222, press_color: 0x444444,
      text: '', color: 0xffffff,
      click_func: () => {
        hintIdx = (hintIdx + 1) % presetHints.length
        workoutHint = presetHints[hintIdx]
        hintWidget.setProperty(prop.MORE, { text: workoutHint })
      }
    })

    createWidget(widget.BUTTON, {
      x: 85, y: 225, w: scrW - 170, h: 42, radius: 21,
      normal_color: 0xfc6950, press_color: 0xfeb4a8,
      text: '保存', text_size: 17, color: 0xffffff,
      click_func: () => {
        let customWorkouts = []
        try {
          const saved = localStorage.getItem(STORAGE_KEYS.customWorkouts)
          if (saved) customWorkouts = JSON.parse(saved)
        } catch (e) {}
        customWorkouts.push({ name: workoutName, hint: workoutHint })
        localStorage.setItem(STORAGE_KEYS.customWorkouts, JSON.stringify(customWorkouts))
        back()
      }
    })

    createWidget(widget.BUTTON, {
      x: 85, y: 280, w: scrW - 170, h: 38, radius: 19,
      normal_color: 0x333333, press_color: 0x555555,
      text: '取消', text_size: 15, color: 0xffffff,
      click_func: () => back()
    })
  }
})
