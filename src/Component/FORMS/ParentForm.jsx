import React, { useState } from "react";
import { supabase } from "../../../src/supabaseClient";
import bcrypt from "bcryptjs";
import Input from "../Inputs/Input.jsx";

const ParentForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    contactNumber: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const hashedPassword = bcrypt.hashSync(formData.password, 10);

      const { data, error } = await supabase
        .from("parents")
        .insert([
          {
            full_name: formData.fullName,
            email: formData.email,
            password: hashedPassword,
            contact_number: formData.contactNumber,
          },
        ])
        .select();

      if (error) throw error;
      alert("Parent registered successfully!");
      console.log("Parent:", data[0]);
    } catch (err) {
      console.error("Registration error:", err);
      alert(`Failed to register: ${err.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white shadow-md rounded-md space-y-4">
      <Input label={"Full Name"} type={"text"} name={"fullName"} value={formData.fullName} onChange={handleChange} placeholder={"Enter your full name"} required />
      <Input label={"Email"} type={"email"} name={"email"} value={formData.email} onChange={handleChange} placeholder={"Enter email"} required />
      <div className="grid grid-cols-2 gap-4">
        <Input label={"Password"} type={"password"} name={"password"} value={formData.password} onChange={handleChange} placeholder={"Enter password"} required />
        <Input label={"Confirm Password"} type={"password"} name={"confirmPassword"} value={formData.confirmPassword} onChange={handleChange} placeholder={"Confirm password"} required />
      </div>
      <Input label={"Contact Number"} type={"tel"} name={"contactNumber"} value={formData.contactNumber} onChange={handleChange} placeholder={"Enter contact number"} required />
      <button type={"submit"} className="w-full bg-[#008080] text-white p-2 rounded hover:bg-teal-600 transition">Register</button>
    </form>
  );
};

export default ParentForm;
