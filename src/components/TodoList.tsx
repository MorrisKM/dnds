import React from 'react'
import type { Todo } from '../models'
import SingleTodo from './SingleTodo';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
interface Props{
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  completedTodos: Todo[];
  setCompletedTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const TodoList:React.FC<Props> = ({todos, setTodos, completedTodos, setCompletedTodos}) => {
  return (
    <div className="container flex w-9/10 justify-between">
      <div className="todo w-49/100 mt-3 bg-green-300 rounded-xl p-4">
        <span className='text-xl'>Active tasks</span>
        <div className='flex justify-evenly w-full flex-wrap'>
          <SortableContext items={todos.map(todo => todo.id)} strategy={verticalListSortingStrategy}>
            {todos.map(todo => (
              <SingleTodo 
                todo={todo} 
                todos={todos} 
                setTodos={setTodos}
                key={todo.id} 
              />
            ))}
          </SortableContext>
        </div>
      </div>
      <div className="todo w-49/100 mt-3 bg-green-400 rounded-xl p-4">
        <span className='text-xl'>Completed tasks</span>
        <div className='flex justify-evenly w-full flex-wrap'>
          <SortableContext items={todos.map(todo => todo.id)} strategy={verticalListSortingStrategy}>
            {completedTodos.map(todo => (
              <SingleTodo 
                todo={todo} 
                todos={completedTodos} 
                setTodos={setCompletedTodos}
                key={todo.id} 
              />
            ))}
          </SortableContext>
        </div>
      </div>
    </div>
  )
}

export default TodoList
