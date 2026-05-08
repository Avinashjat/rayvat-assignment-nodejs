import { useState } from "react";
import API from "../api/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const CreateEvent = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    capacity: "",
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/events", formData);

      toast.success("Event Created");

      navigate("/");
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={submitHandler}
        className="bg-white p-8 rounded-lg shadow-lg w-[450px]"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">Create Event</h2>

        <input
          type="text"
          name="name"
          placeholder="Event Name"
          className="w-full border p-3 mb-4"
          onChange={changeHandler}
        />

        <input
          type="date"
          name="date"
          className="w-full border p-3 mb-4"
          onChange={changeHandler}
        />

        <input
          type="number"
          name="capacity"
          placeholder="Capacity"
          className="w-full border p-3 mb-4"
          onChange={changeHandler}
        />

        <button className="bg-black text-white w-full p-3">Create Event</button>
      </form>
    </div>
  );
};

export default CreateEvent;
