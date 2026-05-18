import { useState } from "react";
import axios from "axios";

function DirectiveForm() {
  const [formData, setFormData] = useState({
    patient_name: "",
    medical_preferences: "",
    life_support_choice: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/directive/create",
        formData
      );

      alert(
        `Directive Created! ID: ${response.data.directive_id}`
      );

    } catch (error) {
      console.error(error);
      alert("Error creating directive");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-8 rounded-2xl w-[500px] space-y-5"
      >
        <h1 className="text-3xl font-bold text-center">
          Advance Medical Directive
        </h1>

        <input
          type="text"
          name="patient_name"
          placeholder="Patient Name"
          className="w-full p-3 rounded bg-zinc-800"
          onChange={handleChange}
        />

        <textarea
          name="medical_preferences"
          placeholder="Medical Preferences"
          className="w-full p-3 rounded bg-zinc-800"
          rows="4"
          onChange={handleChange}
        />

        <input
          type="text"
          name="life_support_choice"
          placeholder="Life Support Choice"
          className="w-full p-3 rounded bg-zinc-800"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-white text-black p-3 rounded font-bold"
        >
          Submit Directive
        </button>
      </form>
    </div>
  );
}

export default DirectiveForm;