import { useState } from 'react';
import './style.css';
import { InputTodo } from './components/InputTodo';
import { InComplateTodos } from './components/IncomplateTodos';
import { ComplateTodos } from './components/ComplateTodos';

export const Todo = () => {
  const [todoText, setTodoText] = useState('');
  const [incomplateTodos, setIncomplateTodos] = useState([]);
  const [complateTodos, setcomplateTodos] = useState([]);

  const onChangeTodoText = (event) => setTodoText(event.target.value);
  const onClickAdd = () => {
    if (todoText === '') return;
    const newTodos = [...incomplateTodos, todoText];
    setIncomplateTodos(newTodos);
    setTodoText('');
  };

  const onclickDelet = (index) => {
    const newTodos = [...incomplateTodos];
    newTodos.splice(index, 1);
    setIncomplateTodos(newTodos);
  };

  const onclickComplate = (index) => {
    const newIncomplateTodos = [...incomplateTodos];
    newIncomplateTodos.splice(index, 1);

    const newComplateTodos = [...complateTodos, incomplateTodos[index]];
    setIncomplateTodos(newIncomplateTodos);
    setcomplateTodos(newComplateTodos);
  };

  const onClickBack = (index) => {
    const newComplateTodo = [...complateTodos];
    newComplateTodo.splice(index, 1);

    const newIncomplateTodos = [...incomplateTodos, complateTodos[index]];
    setcomplateTodos(newComplateTodo);
    setIncomplateTodos(newIncomplateTodos);
  };

  const isMaxLimitIncomplateTodos = incomplateTodos.length >= 5;
  return (
    <>
      <InputTodo
        todoText={todoText}
        onChange={onChangeTodoText}
        onClick={onClickAdd}
        disabled={isMaxLimitIncomplateTodos}
      />
      {isMaxLimitIncomplateTodos && (
        <p style={{ color: 'red' }}>登録できるTODOは5つまでです。</p>
      )}
      <InComplateTodos
        todos={incomplateTodos}
        onclickComplate={onclickComplate}
        onclickDelet={onclickDelet}
      />
      <ComplateTodos todos={complateTodos} onClickBack={onClickBack} />
    </>
  );
};
