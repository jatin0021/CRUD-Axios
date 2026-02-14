import React, { useEffect, useState } from "react";
import { deletePost, getPost } from "../api/PostApi";
import Form from "./Form";

function Posts() {
  const [data, setData] = useState([]);
  const [updateDataApi, setUpdateDataApi] = useState({});

  const getPostData = async () => {
    try {
      const res = await getPost();
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getPostData();
  }, []);

  const handleDeleteBtn = async (id) => {
    try {
      const del = await deletePost(id);
      if (del.status == 200) {
        const newUpdatedPosts = data.filter((curPost) => {
          return curPost.id != id;
        });
        setData(newUpdatedPosts);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleEditBtn = (curElem) => {
    setUpdateDataApi(curElem);
  };

  return (
    <>
      <Form
        data={data}
        setData={setData}
        updateDataApi={updateDataApi}
        setUpdateDataApi={setUpdateDataApi}
      />
      <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 m-10 ">
        {data.map((curElem) => {
          const { id, body, title } = curElem;
          return (
            <li
              key={id}
              className="bg-gray-700 border border-l-6 border-gray-400 rounded-md p-2"
            >
              <p className="text-white font-medium pb-2">{id}</p>
              <p className="text-white font-medium ">
                <span className="text-red-400">Title:</span> {title}
              </p>
              <p className="text-white font-medium ">
                <span className="text-red-400">Body: </span>
                {body}
              </p>
              <button
                className="text-black font-medium border-0 bg-green-500 rounded-xl py-2 px-8 mx-2 my-2 cursor-pointer"
                onClick={() => handleEditBtn(curElem)}
              >
                Edit
              </button>
              <button
                className="text-black font-medium border-0 bg-red-400 rounded-xl py-2 px-8 mx-2 my-2 cursor-pointer "
                onClick={() => handleDeleteBtn(id)}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ol>
    </>
  );
}

export default Posts;
