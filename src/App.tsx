import React, { useState } from 'react'
import InputField from './components/InputField'
import type { Todo } from './models'
import TodoList from './components/TodoList'
import { closestCenter, DndContext, useSensors, useSensor, PointerSensor, KeyboardSensor, type DragEndEvent} from '@dnd-kit/core'
import {arrayMove } from '@dnd-kit/sortable'

//.FC means it is a functional component
const App: React.FC = () => {
  const [todo, setTodo] = useState<string>('')
  const [todos, setTodos] = useState<Todo[]>([])
  const [completedTodos, setCompletedTodos] = useState<Todo[]>([])

  const handleAdd = (e : React.FormEvent<EventTarget>) => {
    e.preventDefault();
    if(todo){
      setTodos([...todos, {id: Date.now(), todo, isDone:false}]);
      setTodo('');
    }
  }
  console.log(todos)
  const sensors = useSensors(
    useSensor(PointerSensor,
      {activationConstraint : {
        distance: 8,
      }}
    ),
    useSensor(KeyboardSensor)
  )

  function handleDragEnd(event: DragEndEvent){
    const {active, over} = event

    if (over && active.id !== over.id ) {
      setTodos(todos => {
        const oldIndex = todos.findIndex(todo => todo.id === active.id)
        const newIndex = todos.findIndex(todo => todo.id === over.id)

        return arrayMove(todos, oldIndex, newIndex)
      })
    }
  }

  return (
    
    <div className='w-dvw h-dvh flex flex-col items-center bg-blue-500 app'>
      <span className='uppercase text-3xl my-5 text-white text-center z-1 heading'>Tasks</span>
      <InputField todo={todo} setTodo={setTodo} handleAdd = {handleAdd}/>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <TodoList 
          todos={todos} 
          setTodos={setTodos} 
          completedTodos={completedTodos}
          setCompletedTodos={setCompletedTodos}
        />
      </DndContext>
    </div>
  )
}

export default App


