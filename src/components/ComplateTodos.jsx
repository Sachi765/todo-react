export const ComplateTodos = (props) => {
  const { todos, onClickBack } = props;
  return (
    <div className="complate-area">
      <p className="title">完了のTODO</p>
      <ul>
        {todos.map((todo, index) => (
          <li key={todo.id}>
            <div className="list-row">
              <p className="todo-item">{todo.text}</p>
              <p className="todo-limit">({todo.limit})</p>
              <button onClick={() => onClickBack(index)}>戻す</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
