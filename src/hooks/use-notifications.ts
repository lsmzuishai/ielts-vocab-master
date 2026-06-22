import { useCallback, useEffect, useRef } from 'react'

export function useNotifications() {
  const permissionRef = useRef<NotificationPermission | null>(null)

  useEffect(() => {
    if (typeof Notification !== 'undefined') {
      permissionRef.current = Notification.permission
    }
  }, [])

  const requestPermission = useCallback(async () => {
    if (typeof Notification === 'undefined') return 'default' as NotificationPermission
    const result = await Notification.requestPermission()
    permissionRef.current = result
    return result
  }, [])

  const sendNotification = useCallback(
    (title: string, options?: NotificationOptions) => {
      if (typeof Notification === 'undefined') return false
      if (Notification.permission !== 'granted') return false
      try {
        new Notification(title, {
          icon: '/ielts-vocab-master/icon-192x192.png',
          badge: '/ielts-vocab-master/icon-192x192.png',
          ...options,
        })
        return true
      } catch {
        return false
      }
    },
    [],
  )

  const scheduleReminder = useCallback(
    (time: string, title: string, body: string) => {
      if (typeof Notification === 'undefined') return
      if (Notification.permission !== 'granted') return

      const [hours, minutes] = time.split(':').map(Number)
      const now = new Date()
      const reminder = new Date()
      reminder.setHours(hours, minutes, 0, 0)

      if (reminder.getTime() <= now.getTime()) {
        reminder.setDate(reminder.getDate() + 1)
      }

      const delay = reminder.getTime() - now.getTime()
      window.setTimeout(() => {
        sendNotification(title, { body })
      }, delay)
    },
    [sendNotification],
  )

  return { requestPermission, sendNotification, scheduleReminder, permissionRef }
}
