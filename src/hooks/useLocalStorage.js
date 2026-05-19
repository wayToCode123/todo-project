import { useState } from "react"


const useLocalStorage = (key, initialValue) => {
  const [data, setData] = useState(JSON.parse(localStorage.getItem(key)) || initialValue)

  function updateLocalStorage (newValue) {
    if (typeof newValue === "function") {
      localStorage.setItem(key, JSON.stringify(newValue(data)))
      setData(newValue(data))
    } else {
      localStorage.setItem(key, JSON.stringify(newValue))
      setData(newValue)
    }
  }

  return [data, updateLocalStorage]
}

export default useLocalStorage