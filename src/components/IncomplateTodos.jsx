export const InComplateTodos = (props) => {
  const { todos, onclickComplate, onclickDelet } = props;
  return (
    <div className="incomplate-area">
      <p className="title">未完了のTODO</p>
      <ul>
        {todos.map((todo, index) => (
          <li key={todo}>
            <div className="list-row">
              <p className="todo-item">{todo}</p>
              <button onClick={() => onclickComplate(index)}>完了</button>
              <button onClick={() => onclickDelet(index)}>削除</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
