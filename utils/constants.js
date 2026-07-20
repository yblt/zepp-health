export const PRESET_WORKOUTS = [
  { name: '卧推', hint: '收紧肩胛，肘部与身体呈75度' },
  { name: '深蹲', hint: '保持背部挺直，膝盖与脚尖方向一致' },
  { name: '硬拉', hint: '杠铃贴近身体，臀部发力' },
  { name: '推举', hint: '核心收紧，不要过度后仰' },
  { name: '引体向上', hint: '肩胛下沉，想象把杠拉向胸口' }
]

export function calcAge(birthYear) {
  const now = new Date()
  return now.getFullYear() - birthYear
}

export function calcHRmax(age) {
  return Math.round(208 - 0.7 * age)
}

export const HR_WARN_THRESHOLD = 0.90
export const HR_DANGER_THRESHOLD = 0.95

export function getLevel(hr, hrMax) {
  const ratio = hr / hrMax
  if (ratio >= HR_DANGER_THRESHOLD) return 'danger'
  if (ratio >= HR_WARN_THRESHOLD) return 'warn'
  return 'normal'
}

export const STORAGE_KEYS = {
  birthYear: 'birthYear',
  restHR: 'restHR',
  hrMax: 'hrMax',
  questionnaireDone: 'questionnaireDone',
  disclaimerAccepted: 'disclaimerAccepted',
  currentWorkout: 'currentWorkout',
  currentSet: 'currentSet',
  targetSet: 'targetSet',
  customWorkouts: 'customWorkouts'
}
