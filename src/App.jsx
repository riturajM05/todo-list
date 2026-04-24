import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/navbar.jsx'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState(() => {
    const stored = localStorage.getItem("todos")
    return stored ? JSON.parse(stored) : []
  })

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  const handleAdd = () => {
    setTodos([...todos, {id:uuidv4(), todo, isCompleted: false, isEditing: false }])
    setTodo("")
  }
  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id;
    })
    setTodos(newTodos)
  }
  const handleDel = (id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id;
    })
    setTodos(newTodos)
  }
  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleCheckbox = (id) => {
    setTodos(
    todos.map(todo =>
      todo.id === id
        ? { ...todo, isCompleted: !todo.isCompleted }
        : todo
    )
  );
  }
  
  

  return (
    <>
      <NavBar />

      <div
        className="
      container
      mx-auto
      mt-5
      p-4
      rounded-3xl
      max-w-[60vw]

      text-center
      text-[#17252a]
      bg-[#3aafa9]

      [&_button]:bg-[#17252a]
      [&_button]:text-[#feffff]
    "
      >
        <div className="heading font-bold text-2xl mb-3">
          TODO LIST
        </div>

        <div className="flex justify-center mb-6">
          <input
            onKeyDown={(e) => {if (e.key == "Enter") {handleAdd()};}}
            type="text"
            onChange={handleChange}
            value={todo}
            placeholder="Add a task"
            className="bg-white w-[35vw] h-8 rounded-l-md px-2"
          />
          <button onClick={handleAdd} className="h-8 w-14 rounded-r-md">
            ADD
          </button>
        </div>

        {todos.map((item) => {
          return <div key={item.id}
            className="
        todos
        flex
        justify-between
        mt-2
        rounded-md
        w-[60%]
        mx-auto

        [&_button]:h-7
        [&_button]:ml-0.5
        [&_button]:w-16
      "
          >
            <input type="checkbox" className='w-7 h-7' checked={item.isCompleted} onChange={() => handleCheckbox(item.id)} />
            <div value={item.todo} className= {`${item.isCompleted?"line-through opacity-50":""} min-h-7 textBox bg-[#def2f1] pl-1 pr-1 flex-1 text-left h-fit`}>{item.todo}</div>

            <div>
            <button onClick={(e) => handleEdit(e, item.id)}>Edit</button>
            <button onClick={() => handleDel(item.id)} className='rounded-r-md'>Delete</button>
            </div>
          </div>
        })}
      </div>
    </>

  )
}

export default App
