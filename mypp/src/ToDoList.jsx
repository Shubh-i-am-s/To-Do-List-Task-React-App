import { useState, useEffect } from "react";

function ToDoList() {
  const [list, setList] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    document.title = `You have ${list.length} tasks`;
  }, [list]);

  const handleText = (e) => {
    setText(e.target.value);
  };
  const handleAddButton = () => {
    if (text.trim() !== "") {
      setList((l) => [...l, text]);
      setText("");
    }
  };
  const handleDeleteButton = (index) => {
    setList((l) => l.filter((_, i) => i !== index));
  };
  const handleUpButton = (index) => {
    if (index > 0) {
      setList((l) => {
        let newList = [...l];
        [newList[index], newList[index - 1]] = [
          newList[index - 1],
          newList[index],
        ];
        return newList; //return the modified list
      });
    }
  };
  const handleDownButton = (index) => {
    if (index < list.length - 1) {
      setList((l) => {
        let newList = [...l];
        [newList[index], newList[index + 1]] = [
          newList[index + 1],
          newList[index],
        ];
        return newList; //return the modified list
      });
    }
  };

  return (
    <>
      <div className="min-h-screen bg-black text-white">
        <div className="flex flex-col items-center mt-10 ">
          <div className="flex-1 w-2xl py-2 mb-4">
            <input
              className="border border-gray-300 p-2 rounded text-grey-700 w-lg"
              type="text"
              value={text}
              onChange={handleText}
              placeholder="Enter your work.."
            />
            <button
              className="ml-2 px-5 py-2 bg-green-500 text-white  font-bold rounded hover:bg-green-600"
              onClick={handleAddButton}
            >
              Add
            </button>
          </div>

          <ul className="w-full max-w-xl">
            {list.map((element, index) => (
              <li
                key={index}
                className=" border-gray-200 mb-1.5 text-2xl font-bold w-md flex space-x-1.5 items-center gap-2"
              >
                {index + 1}.{element}
                <button
                  className=" px-1 py-1 bg-red-500 text-white mb-1.5 font-medium rounded align-centre hover:bg-red-600"
                  onClick={() => handleDeleteButton(index)}
                >
                  Delete
                </button>
                <button
                  className=" px-1.5 py-1 bg-blue-500 text-white mb-1.5 font-bold rounded align-centre hover:bg-blue-600"
                  onClick={() => handleUpButton(index)}
                >
                  👆
                </button>
                <button
                  className=" px-1.5 py-1 bg-blue-500 text-white mb-1.5 font-bold rounded align-centre hover:bg-blue-600"
                  onClick={() => handleDownButton(index)}
                >
                  👇
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default ToDoList;
