import { useState } from 'react';
import './style.css';
import { InputTodo } from './components/InputTodo';
import { InComplateTodos } from './components/IncomplateTodos';
import { ComplateTodos } from './components/ComplateTodos';
import { CurrentDate } from './utils/date';

export const Todo = () => {
  const [todoText, setTodoText] = useState('');
  const [incomplateTodos, setIncomplateTodos] = useState([]);
  const [complateTodos, setcomplateTodos] = useState([]);
  const [todoLimit,setTodoLimit] = useState(CurrentDate());
  const [houseTodos,setHouseTodos] = useState([]);
  const [houseCount,setHouseCount] = useState(0);

  const onChangeTodoText = (event) => setTodoText(event.target.value);
  const onChangeTodoLimit = (event) => setTodoLimit(event.target.value);
  const onClickAdd = () => {
    if (todoText === '') return;
    const newTodo = {
      id:crypto.randomUUID(),
      text:todoText,
      limit:todoLimit
    }
    const newTodos = [...incomplateTodos, newTodo];
    setIncomplateTodos(newTodos);
    setTodoText('');
    setTodoLimit(CurrentDate());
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
    if(Math.random() < 0.5){
      const newHouseTodos = [...houseTodos,incomplateTodos[index]]
      setHouseTodos(newHouseTodos);
      setHouseCount(prevState => prevState + 1);
    } else{
      setcomplateTodos(newComplateTodos);
    }
  };

  const onClickBack = (index) => {
    const newComplateTodo = [...complateTodos];
    newComplateTodo.splice(index, 1);
    const newIncomplateTodos = [...incomplateTodos, complateTodos[index]];
    setcomplateTodos(newComplateTodo);
    setIncomplateTodos(newIncomplateTodos);
  };

  const onclickDogHouse = () =>{
    if (houseTodos.length === 0) return;
    const dogHouseTodos =  [...complateTodos,...houseTodos];
    setHouseCount(0);
    setHouseTodos([]);    
    setcomplateTodos(dogHouseTodos);
  }

  const isMaxLimitIncomplateTodos = incomplateTodos.length >= 5;
  return (
    <>
      <InputTodo
        todoText={todoText}
        onChange={onChangeTodoText}
        onClick={onClickAdd}
        disabled={isMaxLimitIncomplateTodos}
        todoLimit={todoLimit}
        onChangeTodoLimit={onChangeTodoLimit}
        today={CurrentDate()}
      />
      {isMaxLimitIncomplateTodos && (
        <p style={{ color: 'red' }}>未完了のTODOは5つまでです。</p>
      )}
      <InComplateTodos
        todos={incomplateTodos}
        onclickComplate={onclickComplate}
        onclickDelet={onclickDelet}
        onclickDogHouse={onclickDogHouse}
        houseCount={houseCount}
      />
      <ComplateTodos todos={complateTodos} onClickBack={onClickBack} />
    </>
  );
};
