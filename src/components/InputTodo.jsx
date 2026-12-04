
const style = {
  backgroundColor: '#c6e5d9',
  width: '420px',
  height: '30px',
  padding: '8px',
  margin: '8px',
  borderRadius: '8px',
};

export const InputTodo = (props) => {
  const { todoText, onChange, onClick, disabled,todoLimit,onChangeTodoLimit,today} = props;
  return (
    <div style={style}>
      <input
        disabled={disabled}
        placeholder="TODOを入力"
        value={todoText}
        onChange={onChange}
      />
      <input type="date" min={today} value={todoLimit} onChange={onChangeTodoLimit}></input>
      <button disabled={disabled} onClick={onClick}>
        追加
      </button>
    </div>
  );
};
