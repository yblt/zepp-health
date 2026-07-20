import { localStorage } from '@zos/storage'
import { replace } from '@zos/router'

App({
  globalData: {},
  onCreate() {
    const done = localStorage.getItem('questionnaireDone', false)
    if (!done) {
      replace({ url: 'page/questionnaire/index' })
    }
  },
  onDestroy() {}
})
