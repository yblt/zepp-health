import { createWidget, widget, prop, align, text_style } from '@zos/ui'
import { localStorage } from '@zos/storage'
import { reload } from '@zos/router'
import { px } from '@zos/utils'

Page({
  build() {
    createWidget(widget.TEXT, {
      x: px(0), y: px(20), w: px(480), h: px(30),
      color: 0xffffff, text_size: px(20), align_h: align.CENTER_H,
      text: '设置'
    })

    createWidget(widget.TEXT, {
      x: px(20), y: px(60), w: px(440), h: px(18),
      color: 0x888888, text_size: px(14),
      text: '免责声明'
    })

    createWidget(widget.TEXT, {
      x: px(20), y: px(85), w: px(440), h: px(120),
      color: 0x666666, text_size: px(12), text_style: text_style.WRAP,
      text: '本应用的心率预警功能仅供健身参考，不构成任何医疗建议，'
        + '不能替代专业医疗诊断。如果您有心脏病史或其他健康问题，'
        + '请在使用前咨询医生。使用本应用所产生的任何后果由用户自行承担。'
    })

    createWidget(widget.TEXT, {
      x: px(20), y: px(215), w: px(440), h: px(18),
      color: 0x888888, text_size: px(14),
      text: '赞赏支持'
    })

    createWidget(widget.TEXT, {
      x: px(20), y: px(240), w: px(440), h: px(40),
      color: 0xaaaaaa, text_size: px(12), text_style: text_style.WRAP,
      text: '如果您觉得此应用有帮助，欢迎赞助支持后续开发。'
    })

    createWidget(widget.BUTTON, {
      x: px(100), y: px(290), w: px(280), h: px(50), radius: px(25),
      normal_color: 0x333333, press_color: 0x555555,
      text: '重置所有数据', text_size: px(18), color: 0xff6666,
      click_func: () => {
        localStorage.clear()
        reload()
      }
    })

    createWidget(widget.TEXT, {
      x: px(20), y: px(360), w: px(440), h: px(40),
      color: 0x444444, text_size: px(12), align_h: align.CENTER_H,
      text: '足健手环 v1.0.0\nZepp OS 4.0'
    })
  }
})
