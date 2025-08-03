import { useEffect, useState } from "react";
import "./App.css";
import { fetcher } from "./api/fetcher";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function App() {
  const [taskList, setTaskList] = useState([]);
  const [taskAdd, setTaskAdd] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [taskId, setTaskId] = useState("");

  const fetchData = async () => {
    let res = await fetcher(null, `${process.env.REACT_APP_SERVER_URL}/api/v1`, "GET");
    setTaskList(res?.list);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddTask = async () => {
    if (isEdit) {
      let reqBody = {
        id: taskId,
        taskDescription: taskAdd,
      };

      let res = await fetcher(reqBody, `${process.env.REACT_APP_SERVER_URL}/api/v1/update`, "POST");

      if (res?.status) {
        fetchData();
        setTaskAdd("");
        setIsEdit(false);
      }
    } else {
      let reqBody = {
        taskDescription: taskAdd,
      };

      let res = await fetcher(reqBody, `${process.env.REACT_APP_SERVER_URL}/api/v1`, "POST");

      if (res?.status) {
        fetchData();
        setTaskAdd("");
      }
    }
  };

  const handleUpdateTask = async (id) => {
    let res = await fetcher(null, `${process.env.REACT_APP_SERVER_URL}/api/v1/${id}`, "GET");
    if (res?.status) {
      setTaskAdd(res?.task?.taskDescription);
    }
  };

  const handleDeleteTask = async (id) => {
    let res = await fetcher(
      { id },
      `${process.env.REACT_APP_SERVER_URL}/api/v1/delete`,
      "POST"
    );
    if (res?.status) {
      fetchData();
    }
  };

  return (
    <div className="w-full h-[100vh] flex items-center justify-center">
      <div className="w-[50%] h-[70%] flex flex-col items-center gap-4">
        <div className="w-full max-w-[300px] flex justify-center gap-4">
          <input
            type="text"
            className="border border-gray-200 outline-none rounded-md px-2"
            value={taskAdd}
            onChange={(e) => setTaskAdd(e.target.value)}
          />
          <button
            className="bg-[#3498db] py-2 px-5 rounded-md"
            onClick={handleAddTask}
          >
            {isEdit ? "Update" : "Add"}
          </button>
        </div>
        <div className="w-full max-w-[300px] flex flex-col gap-3">
          {taskList?.map((item) => (
            <div className="w-full flex items-center justify-between">
              <div>{item?.taskDescription}</div>
              <div className="flex items-center gap-2">
                <div
                  className="bg-gray-200 p-2 rounded-md cursor-pointer"
                  onClick={() => {
                    handleUpdateTask(item?._id);
                    setIsEdit(true);
                    setTaskId(item?._id);
                  }}
                >
                  <FaEdit />
                </div>
                <div
                  className="bg-gray-200 p-2 rounded-md cursor-pointer"
                  onClick={() => handleDeleteTask(item?._id)}
                >
                  <MdDelete />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
