import { Button, Checkbox, Input } from "antd";
import {
  DeleteFilled,
  EditFilled,
  CheckOutlined,
  CloseOutlined,
} from "@ant-design/icons";

function TodoItem({
  todo,
  updateId,
  updateText,
  setUpdateText,
  cancelUpdate,
  updateTodo,
  handleToggle,
  startUpdate,
  deleteTodo,
}) {
  const isEditing = updateId === todo.id;

  return (
    <li className="todo-item">
      <div className="contents">
        <Checkbox checked={todo.isDone} onChange={() => handleToggle(todo.id)} />

        {isEditing ? (
          <Input
            value={updateText}
            onChange={(e) => setUpdateText(e.target.value)}
            onPressEnter={() => updateTodo(todo.id)}
          />
        ) : (
          <div>
            <strong
              style={{
                textDecoration: todo.isDone ? "line-through" : "none",
                opacity: todo.isDone ? 0.5 : 1,
              }}
            >
              {todo.text}
            </strong>
            <p style={{ opacity: todo.isDone ? 0.5 : 1 }}>{todo.datetime}</p>
          </div>
        )}
      </div>

      <div className="btn-group">
        {isEditing ? (
          <>
            <Button
              type="primary"
              icon={<CheckOutlined />}
              onClick={() => updateTodo(todo.id)}
            >
              Save
            </Button>
            <Button icon={<CloseOutlined />} onClick={cancelUpdate}>
              Cancel
            </Button>
          </>
        ) : (
          <Button
            icon={<EditFilled />}
            onClick={() => startUpdate(todo)}
            disabled={todo.isDone}
          >
            Edit
          </Button>
        )}

        <Button
          danger
          icon={<DeleteFilled />}
          onClick={() => deleteTodo(todo.id)}
        >
          Delete
        </Button>
      </div>
    </li>
  );
}

export default TodoItem;
