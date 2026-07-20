import { createWidget, widget, prop, align } from '@zos/ui'
import { localStorage } from '@zos/storage'
import { push } from '@zos/router'
import { PRESET_WORKOUTS, calcHRmax, calcAge, getLevel, STORAGE_KEYS } from '../../utils/constants'

let hrTextWidget, hrIndicatorWidget, workoutNameWidget, setsWidget, hintWidget, counterWidget
let currentWorkoutIdx = 0
let currentSets = 0
let targetSets = 5
let hrMax = 150
let simTimer = null

function recordSet() {
  currentSets++
  try { localStorage.setItem(STORAGE_KEYS.currentSet, currentSets) } catch (e) {}
  try { new (require('@zos/sensor').Vibrator)().start() } catch (e) {}

  if (currentSets >= targetSets) {
    setsWidget.setProperty(prop.MORE, { text: currentSets + '/' + targetSets, color: 0x00ff00 })
    setTimeout(() => {
      currentSets = 0
      try { localStorage.setItem(STORAGE_KEYS.currentSet, 0) } catch (e) {}
      setsWidget.setProperty(prop.MORE, { text: '0/' + targetSets, color: 0xffcc00 })
    }, 2000)
  } else {
    setsWidget.setProperty(prop.MORE, { text: currentSets + '/' + targetSets })
  }
}

Page({
  build() {
    try {
      const birthYear = parseInt(localStorage.getItem(STORAGE_KEYS.birthYear, 1990))
      hrMax = calcHRmax(calcAge(birthYear))
    } catch (e) { hrMax = 150 }

    try {
      const savedSets = localStorage.getItem(STORAGE_KEYS.targetSet)
      if (savedSets) targetSets = parseInt(savedSets)
    } catch (e) {}

    try {
      const savedWorkout = localStorage.getItem(STORAGE_KEYS.currentWorkout)
      if (savedWorkout !== null && savedWorkout !== undefined) {
        currentWorkoutIdx = parseInt(savedWorkout)
        if (currentWorkoutIdx >= PRESET_WORKOUTS.length) currentWorkoutIdx = 0
      }
      const savedSet = localStorage.getItem(STORAGE_KEYS.currentSet)
      if (savedSet) currentSets = parseInt(savedSet)
    } catch (e) {}

    const wo = PRESET_WORKOUTS[currentWorkoutIdx]
    const scrW = 480
    const scrH = 480

    createWidget(widget.TEXT, {
      x: 0, y: 30, w: scrW, h: 28,
      color: 0x888888, text_size: 14, align_h: align.CENTER_H,
      text: '足健手环'
    })

    hintWidget = createWidget(widget.TEXT, {
      x: 65, y: 62, w: scrW - 130, h: 36,
      color: 0xaaaaaa, text_size: 12, align_h: align.CENTER_H,
      text: wo.hint
    })

    workoutNameWidget = createWidget(widget.TEXT, {
      x: 65, y: 105, w: scrW - 130, h: 36,
      color: 0xffffff, text_size: 22, align_h: align.CENTER_H,
      text: wo.name
    })

    setsWidget = createWidget(widget.TEXT, {
      x: 65, y: 145, w: scrW - 130, h: 46,
      color: 0xffcc00, text_size: 34, align_h: align.CENTER_H,
      text: currentSets + '/' + targetSets
    })

    hrIndicatorWidget = createWidget(widget.CIRCLE, {
      x: scrW / 2 - 40, y: 205,
      r: 5, color: 0x00ff00
    })

    hrTextWidget = createWidget(widget.TEXT, {
      x: 0, y: 200, w: scrW, h: 26,
      color: 0x00ff00, text_size: 15, align_h: align.CENTER_H,
      text: '心率: --'
    })

    // 选择动作按钮
    createWidget(widget.BUTTON, {
      x: 50, y: 250, w: scrW - 100, h: 36, radius: 18,
      normal_color: 0x222244, press_color: 0x444466,
      text: '选择动作', text_size: 14, color: 0xffffff,
      click_func: () => {
        push({ url: 'page/select/index' })
      }
    })

    // 设置按钮
    createWidget(widget.BUTTON, {
      x: 50, y: 290, w: scrW - 100, h: 36, radius: 18,
      normal_color: 0x224422, press_color: 0x446644,
      text: '设置', text_size: 14, color: 0xffffff,
      click_func: () => {
        push({ url: 'page/questionnaire/index' })
      }
    })

    // 记录一组按钮
    createWidget(widget.BUTTON, {
      x: 60, y: 330, w: scrW - 120, h: 40, radius: 20,
      normal_color: 0xcc5500, press_color: 0xff7722,
      text: '记录一组 ✓', text_size: 16, color: 0xffffff,
      click_func: () => recordSet()
    })

    counterWidget = createWidget(widget.TEXT, {
      x: 0, y: scrH - 32, w: scrW, h: 24,
      color: 0x555555, text_size: 11, align_h: align.CENTER_H,
      text: '动作 ' + (currentWorkoutIdx + 1) + '/' + PRESET_WORKOUTS.length
    })

    // 模拟心率
    try {
      simTimer = setInterval(() => {
        const simHR = 75 + Math.floor(Math.random() * 50)
        const level = getLevel(simHR, hrMax)
        let c = 0x00ff00
        if (level === 'warn') c = 0xffaa00
        if (level === 'danger') c = 0xff0000
        try {
          hrTextWidget.setProperty(prop.MORE, { text: '心率: ' + simHR, color: c })
          hrIndicatorWidget.setProperty(prop.MORE, { color: c })
        } catch (e) {}
      }, 3000)
    } catch (e) {}
  },

  onDestroy() {
    if (simTimer) clearInterval(simTimer)
  }
})
