import React from "react";
import { useState } from "react";
import "./App.css";

export const App = () => {
  const [allTask, setAllTask] = useState([]);
  const [current, setCurrent] = useState("");
  const [editText, setEditText] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const onHandleChange = (e) => {
    setCurrent(e.target.value);
  };

  const onHandleSubmit = (e) => {
    // let res = [...allTask,input]
    // allTask.push(current)

    // let temp = allTask
    // temp.push(current)

    // current = 'yhiuh'
    setAllTask([...allTask, { text: current, status: false }]);
    setCurrent("");
  };

  const onHandleRemove = (index) => {
    setAllTask(allTask.filter((task, ind) => ind !== index));
  };

  const onHandleLine = (index) => {
    const res = [...allTask];
    console.log(res[index].status);
    res[index].status = !res[index].status;

    setAllTask(res);
    console.log(res[index].status);
  };

  // const onEdit = (index) => {
  //   const update = allTask.filter((task,data) => data == index)
  //   const temp = update[0]
  //   console.log(temp);
  //   setEditText(temp.text)
  // }

  const onEditChange = (e) => {
    setEditText(e.target.value);
  };

  const onEdit = (index) => {
    const temp = allTask[index];
    setEditText(temp.text);
    setEditIndex(index);
  };

  const onEditSave = () => {
    // if (editIndex === null) return;

    const updatedTasks = allTask.map((task, index) =>
      index === editIndex ? { ...task, text: editText } : task
    );

    setAllTask(updatedTasks);
    setEditText("");
    setEditIndex(null);
  };

  return (
    <div className="app">
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>

      <div className="subHeading">
        <br />
        <h2>Plan It. Do It. Done. 🎯 </h2>
      </div>

      <div className="input">
        <input
          value={current}
          onChange={onHandleChange}
          type="text"
          placeholder="🖊️ Add item..."
        />
        <i onClick={onHandleSubmit} className="fas fa-plus"></i>
      </div>
      {editIndex !== null && (
        <div className="input">
          <input
            value={editText}
            onChange={onEditChange}
            type="text"
            placeholder="🖊️ Edit item..."
          />
          <i onClick={onEditSave} className="fas fa-save"></i>
        </div>
      )}
      <div className="todos">
        {allTask.map((data, index) => {
          return (
            <div className="todo">
              <div className="left">
                
                <input
                  type="checkbox"
                  checked={data.status}
                  onChange={() => onHandleLine(index)}
                />

                <p
                  key={index}
                  style={{
                    textDecoration: data.status ? "line-through" : "none",
                    color: data.status ? "grey" : "black",
                  }}
                >
                  {data.text}
                </p>
              </div>

              <div className="right">
                <i onClick={() => onEdit(index)} class="far fa-edit"></i>
                <i
                  onClick={() => onHandleRemove(index)}
                  className="fas fa-times"
                ></i>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
