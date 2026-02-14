import React, { useEffect, useState } from "react";
import { createPost, updateData } from "../api/PostApi";

function Form({ setData, updateDataApi, setUpdateDataApi }) {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });

  const isEditMode = updateDataApi && Object.keys(updateDataApi).length > 0;

  /* Load data into form when Edit button is clicked */
  useEffect(() => {
    if (isEditMode) {
      setAddData({
        title: updateDataApi.title || "",
        body: updateDataApi.body || "",
      });
    }
  }, [updateDataApi, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddData((prev) => ({ ...prev, [name]: value }));
  };

  /* CREATE POST */
  const addPostData = async () => {
    const res = await createPost(addData);

    if (res.status === 201) {
      setData((prev) => [...prev, res.data]);
      setAddData({ title: "", body: "" });
    }
  };

  /* UPDATE POST */
  const updatePostData = async () => {
    const res = await updateData(updateDataApi.id, addData);

    if (res.status === 200) {
      setData((prev) =>
        prev.map((item) =>
          item.id === updateDataApi.id ? res.data : item
        )
      );

      setAddData({ title: "", body: "" });
      setUpdateDataApi({});
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    isEditMode ? updatePostData() : addPostData();
  };

  return (
    <div className="flex justify-center my-5">
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
      >
        <input
          className="text-white outline-0 border border-gray-400 p-2 m-2 rounded-lg"
          type="text"
          placeholder="Add Title"
          name="title"
          value={addData.title}
          onChange={handleChange}
          required
        />

        <input
          className="text-white outline-0 border border-gray-400 p-2 m-2 rounded-lg"
          type="text"
          placeholder="Add Body Content"
          name="body"
          value={addData.body}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className={`text-black text-lg font-medium rounded-xl py-2 px-8 mx-2 my-2 cursor-pointer ${
            isEditMode
              ? "bg-green-500 hover:bg-green-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {isEditMode ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
}

export default Form;
