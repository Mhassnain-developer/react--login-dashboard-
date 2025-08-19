import React, { useState } from 'react'

const TodosList = () => {
  const [todo, setTodo] = useState({})
  const [todosList, setTodosList] = useState([])

  const HandleTodoChange = (e) => {
    setTodo({ ...todo, task: e.target.value })
  }

  const HandleTodoDueChange = (e) => {
    setTodo({ ...todo, due: e.target.value })
  }

  const addTodo = (e) => {
    e.preventDefault()

    if (!todo.task || !todo.due) {
      alert("Please enter both task and due date")
      return
    }

    setTodosList([...todosList, todo])
    setTodo({})
  }

  const removeTodo = (todoToRemove) => {
    const updatedList = todosList.filter((tl) => tl !== todoToRemove)
    setTodosList(updatedList)
  }

  return (
    <div>
      {/* Todo list display */}
      {todosList.map((tl) => (
        <div style={{ marginBottom: "10px", padding: "5px", border: "1px solid gray" }}>
          <div> {tl.task}</div>
          <div>{tl.due}</div>
          <button onClick={() => removeTodo(tl)}>Delete</button>
        </div>
      ))}

      {/* Todo form */}
      <form onSubmit={addTodo}>
        <div>
          <input
            type="text"
            name="todo"
            id="todo"
            placeholder="Enter todo task"
            value={todo.task || ""}
            onChange={HandleTodoChange}
          />
        </div>

        <div>
          <input
            type="datetime-local"
            name="due"
            id="due"
            value={todo.due}
            onChange={HandleTodoDueChange}
          />
        </div>

        <button type="submit">Add</button>
      </form>
    </div>
  )
}

export default TodosList
