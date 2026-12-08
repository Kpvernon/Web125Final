// weatherapi hour.time looks like "2026-12-07 15:00" -> "3 PM"
const formatHour = (time) => {
  const hourDate = new Date(time.replace(' ', 'T'))
  return hourDate.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })
}

export default formatHour
