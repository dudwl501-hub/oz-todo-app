import {
  PlusCircleFilled,
} from "@ant-design/icons";
import { Button, Input, Typography } from "antd";
import "antd/dist/reset.css";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/ko";
import TodoItem from "./components/TodoItem.jsx";

dayjs.extend(relativeTime);
dayjs.locale("ko");

const { Title } = Typography;
const STORAGE_KEY = "stTodos";

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [inputTodo, setInputTodo] = useState("");

  // ✅ 요구되는 이름들로 맞춤
  const [updateId, setUpdateId] = useState(null);
  const [updateText, setUpdateText] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const createTodo = () => {
    const text = inputTodo.trim();
    if (!text) return;

    setTodos((prev) => [
      {
        id: Date.now(),
        text,
        isDone: false,
        datetime: dayjs().format("MM.DD.YYYY / HH:mm"),
      },
      ...prev,
    ]);

    setInputTodo("");
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    if (updateId === id) {
      setUpdateId(null);
      setUpdateText("");
    }
  };

  const startUpdate = (todo) => {
    setUpdateId(todo.id);
    setUpdateText(todo.text);
  };

  const cancelUpdate = () => {
    setUpdateId(null);
    setUpdateText("");
  };

  const updateTodo = (id) => {
    const next = updateText.trim();
    if (!next) return;

    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: next } : todo))
    );

    setUpdateId(null);
    setUpdateText("");
  };

  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  return (
    <div className="todo-container">
      <Title level={1}>Ghost To-do</Title>

      <div className="input-container">
        <Input
          placeholder="Input here"
          value={inputTodo}
          onChange={(e) => setInputTodo(e.target.value)}
          onPressEnter={createTodo}
        />
        <Button type="primary" icon={<PlusCircleFilled />} onClick={createTodo}>
          Add
        </Button>
      </div>

      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            updateId={updateId}
            updateText={updateText}
            setUpdateText={setUpdateText}
            cancelUpdate={cancelUpdate}
            updateTodo={updateTodo}
            handleToggle={handleToggle}
            startUpdate={startUpdate}
            deleteTodo={deleteTodo}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
