import { useState, useEffect } from 'react';
import './Todolist.css';

export const Todolist = () => {
  // Load saved todos from local storage
  const getTodosFromStorage = () => {
    const storedTodos = localStorage.getItem('todos');
    return storedTodos ? JSON.parse(storedTodos) : [];
  };

  let [todo, setTodo] = useState('');
  let [todoList, setTodoList] = useState(getTodosFromStorage());
  let [searchQuery, setSearchQuery] = useState('');

  // Save todos to local storage when todoList updates
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todoList));
  }, [todoList]);

  const addTodo = (event) => {
    event.preventDefault();
    if (todo.trim() === '') return;
    let newTodo = { text: todo, completed: false };
    setTodoList([...todoList, newTodo]);
    setTodo('');
  };

  // Toggle "completed" status
  const toggleComplete = (index) => {
    let updatedTodos = [...todoList];
    updatedTodos[index].completed = !updatedTodos[index].completed;
    setTodoList(updatedTodos);
  };

  // Delete a todo
  const deleteTodo = (index) => {
    let updatedTodos = todoList.filter((_, i) => i !== index);
    setTodoList(updatedTodos);
  };

  // Filter todos based on search query
  const filteredTodos = todoList.filter(item =>
    item.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate stats
  const totalTasks = todoList.length;
  const completedTasks = todoList.filter(item => item.completed).length;
  const activeTasks = totalTasks - completedTasks;
  const filteredTotal = filteredTodos.length;


  return (
    <div className="todo-container">

      {/* Input Section */}
      <div className="input-container">
        <form onSubmit={addTodo}>
          <input
            type="text"
            value={todo}
            onChange={(event) => setTodo(event.target.value)}
            placeholder="What's on your mind..."
          />
          <button type="submit">Add Task</button>
        </form>
      </div>

      {/* Search Section */}
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="🔍 Search tasks..."
        />
      </div>

      {/* Todo List Section */}
      <div className="todo-list-container">
        {todoList.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">✨</div>
            <div className="empty-state-text">Your canvas awaits</div>
            <div className="empty-state-subtext">Add your first task to begin your journey</div>
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="no-results">
            <div className="no-results-text">No tasks found</div>
            <div className="no-results-subtext">Try adjusting your search query</div>
          </div>
        ) : (
          <ul className="todo-list">
            {filteredTodos.map((item) => {
              const originalIndex = todoList.findIndex(todo => todo === item);
              return (
                <li key={originalIndex} className={`todo-item ${item.completed ? 'completed' : ''}`}>
                  <span onClick={() => toggleComplete(originalIndex)}>{item.text}</span>
                  <button
                    className="delete-btn"
                    onClick={() => deleteTodo(originalIndex)}
                    aria-label="Delete task"
                    title="Delete task"
                  >
                    ×
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Stats Footer */}
      {totalTasks > 0 && (
        <div className="todo-stats">
          <div className="stats-item">
            <span>{searchQuery ? 'Showing:' : 'Total:'}</span>
            <span className="stats-badge">{searchQuery ? filteredTotal : totalTasks}</span>
          </div>
          <div className="stats-item">
            <span>Active:</span>
            <span className="stats-badge">{activeTasks}</span>
          </div>
          <div className="stats-item">
            <span>Completed:</span>
            <span className="stats-badge completed">{completedTasks}</span>
          </div>
        </div>
      )}
    </div>
  );
};