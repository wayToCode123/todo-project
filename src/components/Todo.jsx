import { useState } from "react"
import Input from "./Input"
import DateAndTime from "./DateAndTime"
import useLocalStorage from "../hooks/useLocalStorage"

const Todo = () => {
  const [todo, setTodo] = useState({task: "", checked: false})
  const [todoList, setTodoList] = useLocalStorage("todoList", [])

  // function to handle input
  const handleInput = (task) => {
    const todo = {
      task: task,
      checked: false
    }
    setTodo(todo)
  }

  // function to check or delete todo
  const handleButtonClick = (e) => {
    if (e.target.id === 'check') {
      const id = e.target.closest('li').dataset.id
      setTodoList((prev) => {
        return prev.map((todo) => {
          if (todo.id === id) {
            return {...todo, checked:!todo.checked}
          } else {
            return todo
          }
        })
      })
    } else if (e.target.id === "delete") {
      const id = e.target.closest('li').dataset.id
      setTodoList((prev) => {
        return prev.filter((todo) => {
          if (todo.id !== id) return todo
        })
      })
    }
  }

  // validate Input
  const validateTask = () => {
    if (!todo.task) return

    const isAlreadyPresent =  todoList.find((totoObj) => totoObj.task === todo.task)
    if (isAlreadyPresent) return

    return true
  }

  // handle form submit
  const handleFormSubmit = (e) => {
    // prevents default form submit behavior
    e.preventDefault()

    // check validation on input
    const validate = validateTask()
    if (!validate) return

    setTodoList((prev) => [...prev, {...todo, id:crypto.randomUUID()}])
    setTodo({task: '', checked: false})
  }

  return (
    <form onSubmit={handleFormSubmit} className="text-white my-5 flex flex-col items-center">
      <h1 className="font-medium text-3xl">Todo List</h1>
      <DateAndTime />
      <div className="flex">
        <Input todo={todo.task} handleInput={handleInput} />
        <button className="bg-blue-400 hover:bg-blue-500 transition-colors duration-200 text-center px-4 py-2 rounded-r-lg cursor-pointer">Add Task</button>
      </div>
      {
        todoList.length > 0 &&
        <ul onClick={handleButtonClick} className="mt-8 grid items-start content-start w-full gap-3 overflow-auto">
          {
            todoList.map(({id, task, checked}) => (
              <li data-id={id} key={id} className="bg-white px-4 py-1 rounded-lg text-black flex items-center justify-between">
                <span className={`${checked ? 'line-through' : ''}`}>{task}</span>
                <div className="flex gap-2">
                  <span id="check" className="bg-green-600 hover:bg-green-700 transition-colors duration-300 rounded-full cursor-pointer font-bold text-md w-7 aspect-square flex justify-center items-center text-white">✓</span>
                  <span id="delete" className="bg-red-600 hover:bg-red-700 transition-colors duration-300 rounded-full cursor-pointer font-bold text-md w-7 aspect-square flex justify-center items-center text-white">🗑️</span>
                </div>
              </li>
            ))
          }
        </ul>
      }
      {
        todoList.length > 0 && <button onClick={() => setTodoList([])} className="text-center mx-auto rounded-sm cursor-pointer bg-red-500 hover:bg-red-600 transition-colors duration-300 px-4 py-1 my-4">clear</button>
      }
    </form>
  )
}

export default Todo