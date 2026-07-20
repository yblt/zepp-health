import { createWidget, widget, prop, align, text_style } from '@zos/ui'
import { localStorage } from '@zos/storage'
import { replace } from '@zos/router'
import { calcHRmax, calcAge, STORAGE_KEYS } from '../../utils/constants'

let yearWidget, ageWidget
let birthYear = 1990

Page({
  build() {
    const savedYear = localStorage.getItem(STORAGE_KEYS.birthYear)
    if (savedYear) birthYear = parseInt(savedYear)

    const scrW = 480

    createWidget(widget.TEXT, {
      x: 0, y: 12, w: scrW, h: 26,
      color: 0xffffff, text_size: 18, align_h: align.CENTER_H,
      text: '个人设置'
    })

    createWidget(widget.TEXT, {
      x: 0, y: 48, w: scrW, h: 22,
      color: 0x888888, text_size: 13, align_h: align.CENTER_H,
      text: '出生年份'
    })

    yearWidget = createWidget(widget.TEXT, {
      x: 0, y: 75, w: scrW, h: 32,
      color: 0xffcc00, text_size: 28, align_h: align.CENTER_H,
      text: birthYear + ' 年'
    })

    ageWidget = createWidget(widget.TEXT, {
      x: 0, y: 118, w: scrW, h: 24,
      color: 0x00ff00, text_size: 18, align_h: align.CENTER_H,
      text: calcAge(birthYear) + ' 岁'
    })

    const btnW = 50, btnH = 50, btnR = 25

    createWidget(widget.BUTTON, {
      x: 180, y: 160, w: btnW, h: btnH, radius: btnR,
      normal_color: 0x333333, press_color: 0x555555,
      text: '−', text_size: 26, color: 0xffffff,
      click_func: () => {
        if (birthYear < 2020) {
          birthYear++
          updateDisplay()
        }
      }
    })

    createWidget(widget.BUTTON, {
      x: 250, y: 160, w: btnW, h: btnH, radius: btnR,
      normal_color: 0x333333, press_color: 0x555555,
      text: '+', text_size: 26, color: 0xffffff,
      click_func: () => {
        if (birthYear > 1920) {
          birthYear--
          updateDisplay()
        }
      }
    })

    createWidget(widget.TEXT, {
      x: 50, y: 240, w: scrW - 100, h: 105,
      color: 0x666666, text_size: 11,
      text_style: text_style.WRAP,
      align_h: align.CENTER_H,
      text: '免责声明\n本应用的心率预警功能仅供健身参考，不构成任何医疗建议，不能替代专业医疗诊断。如有心脏病史或其他健康问题，请在使用前咨询医生。'
    })

    createWidget(widget.BUTTON, {
      x: 90, y: 355, w: scrW - 180, h: 44, radius: 22,
      normal_color: 0xfc6950, press_color: 0xfeb4a8,
      text: '保存', text_size: 18, color: 0xffffff,
      click_func: () => {
        const age = calcAge(birthYear)
        const hrMax = calcHRmax(age)
        localStorage.setItem(STORAGE_KEYS.birthYear, birthYear)
        localStorage.setItem(STORAGE_KEYS.hrMax, hrMax)
        localStorage.setItem(STORAGE_KEYS.questionnaireDone, true)
        replace({ url: 'page/workout/index' })
      }
    })

    function updateDisplay() {
      yearWidget.setProperty(prop.MORE, { text: birthYear + ' 年' })
      ageWidget.setProperty(prop.MORE, { text: calcAge(birthYear) + ' 岁' })
    }
  }
})
