import { useCallback, useEffect, useRef, useState } from 'react'
import { couple, guests, weddingDate } from './data/wedding.js'

// Match an invitation by email, or by the last 7-10 digits of a phone number.
export function findGuest(input, list = guests) {
  const text = (input || '').trim().toLowerCase()
  const digits = text.replace(/\D/g, '')
  return (
    list.find((g) => g.email === text || (digits.length >= 7 && g.phone.endsWith(digits.slice(-10)))) || null
  )
}

export const percent = (item) => Math.min(100, Math.round((item.raised / item.price) * 100))

export const mapsUrl = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const fileToDataUrl = (file) =>
  new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.readAsDataURL(file)
  })

// Build an .ics calendar file for one schedule item and download it.
export function downloadIcs(item) {
  const y = +item.date.slice(0, 4), mo = +item.date.slice(4, 6) - 1, d = +item.date.slice(6, 8)
  const h = +item.hm.slice(0, 2), mi = +item.hm.slice(2, 4)
  const stamp = (dt) => dt.toISOString().replace(/[-:]/g, '').slice(0, 15)
  // Local wall-clock time stored in a UTC Date, then labelled with TZID below.
  const start = new Date(Date.UTC(y, mo, d, h, mi))
  const end = new Date(start.getTime() + item.mins * 60000)
  const title = `${couple.names} Wedding`
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${title}//EN`, 'BEGIN:VEVENT',
    `UID:${item.date}${item.hm}-${item.title.replace(/\W/g, '')}@wedding`,
    `DTSTAMP:${stamp(new Date())}Z`,
    `DTSTART;TZID=America/Toronto:${stamp(start)}`,
    `DTEND;TZID=America/Toronto:${stamp(end)}`,
    `SUMMARY:${item.title.replace(/&/g, 'and')} — ${title}`,
    `LOCATION:${item.venue}\\, ${couple.venue}\\, ${couple.town}`,
    item.dress ? `DESCRIPTION:Dress code: ${item.dress}` : `DESCRIPTION:${title}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  a.download = `${item.title.replace(/\W+/g, '-').toLowerCase()}.ics`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

export function useCountdown(target = weddingDate) {
  const [left, setLeft] = useState(() => timeLeft(target))
  useEffect(() => {
    const t = setInterval(() => setLeft(timeLeft(target)), 1000)
    return () => clearInterval(t)
  }, [target])
  return left
}

export function timeLeft(target, now = new Date()) {
  const ms = Math.max(0, target - now)
  return {
    Days: Math.floor(ms / 864e5),
    Hours: Math.floor(ms / 36e5) % 24,
    Mins: Math.floor(ms / 6e4) % 60,
    Secs: Math.floor(ms / 1e3) % 60,
  }
}

export function useToast() {
  const [message, setMessage] = useState('')
  const timer = useRef()
  const show = useCallback((text) => {
    setMessage(text)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 3200)
  }, [])
  return [message, show]
}

// localStorage can throw (private mode, quota); fall back to in-page state only.
export function readStored(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}
export function writeStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* not saved; the in-page state still works */
  }
}
