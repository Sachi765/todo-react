import {  calculateRemainingDays,limitStatusClass,limitStatusText } from '../utils/date';
import { Dog } from '../components/Dog';
import dogHouse from "../assets/dog-house.svg";
export const InComplateTodos = (props) => {
  const { todos, onclickComplate, onclickDelet,onclickDogHouse,houseCount } = props;
  return (
    <div className="incomplate-area">
      <p className="title">未完了のTODO</p>
      <ul>
        {todos.map((todo, index) => {
          const remainingDays = calculateRemainingDays(todo.limit);
          const statusClass = limitStatusClass(remainingDays);
          const statusText = limitStatusText(statusClass,remainingDays);
          return(
            <li key={todo.id}>
            <div className="list-row">
              <p className="todo-item">{todo.text}</p>
              <p className="todo-limit">({todo.limit})</p>
              <p className={statusClass}>{statusText}</p>
              <button onClick={() => onclickComplate(index)}>完了</button>
              <button onClick={() => onclickDelet(index)}>削除</button>
            </div>
          </li>
          )
          })
        }
      </ul>
      <Dog todoCount={todos.length} />
      <div className='dog-house'onClick={() =>onclickDogHouse()}>
      {houseCount > 0 && <span className="house-badge">{houseCount}</span>}
      <img src={dogHouse} alt="犬小屋" />
      </div>
    </div>
  );
};
