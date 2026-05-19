import { useEffect, useState } from "react"

const DateAndTime = () => {
  const [dateAndTime, setDateAndTime] = useState({
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString()
  })

  useEffect(() => {
    let timerId = setTimeout(() => {
      setDateAndTime({
        date: new Date().toLocaleDateString("en-IN"),
        time: new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      })
    }, 1000);

    return () => clearTimeout(timerId)
  }, [dateAndTime])
  
  return (
    <p className="my-2">{dateAndTime.date} - {dateAndTime.time.toUpperCase()}</p>
  )
}

export default DateAndTime