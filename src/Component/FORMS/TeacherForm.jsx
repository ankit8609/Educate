import React, { useState } from "react";
import { supabase } from "../../../src/supabaseClient";
import bcrypt from "bcryptjs";
import Input from "../Inputs/Input.jsx";

const TeacherForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    dateOfBirth: "",
    gender: "",
    subject: "",
    experience: "",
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
        .from("teachers")
        .insert([
          {
            full_name: formData.fullName,
            email: formData.email,
            password: hashedPassword,
            date_of_birth: formData.dateOfBirth,
            gender: formData.gender,
            subjects: formData.subject
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
            experience: Number(formData.experience),
            contact_number: formData.contactNumber,
          },
        ])
        .select();

      if (error) throw error;
      alert("Teacher registered successfully!");
      console.log("Teacher:", data[0]);
    } catch (err) {
      console.error("Registration error:", err);
      alert(`Failed to register: ${err.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white shadow-md rounded-md space-y-4">
      <Input label={"Full Name"} type={"text"} name={"fullName"} value={formData.fullName} onChange={handleChange} placeholder={"Enter full name"} required />
      <Input label={"Email"} type={"email"} name={"email"} value={formData.email} onChange={handleChange} placeholder={"Enter email"} required />
      <div className="grid grid-cols-2 gap-4">
        <Input label={"Password"} type={"password"} name={"password"} value={formData.password} onChange={handleChange} placeholder={"Enter password"} required />
        <Input label={"Confirm Password"} type={"password"} name={"confirmPassword"} value={formData.confirmPassword} onChange={handleChange} placeholder={"Confirm password"} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Input label={"Date of Birth"} type={"date"} name={"dateOfBirth"} value={formData.dateOfBirth} onChange={handleChange} required />
        <Input label={"Gender"} type={"select"} name={"gender"} value={formData.gender} onChange={handleChange} options={[{ value: "", label: "Select gender" }, { value: "Male", label: "Male" }, { value: "Female", label: "Female" }, { value: "Other", label: "Other" }]} required />
      </div>
      <Input label={"Subjects Taught"} type={"text"} name={"subject"} value={formData.subject} onChange={handleChange} placeholder={"e.g., Mathematics, English"} required />
      <Input label={"Years of Experience"} type={"number"} name={"experience"} value={formData.experience} onChange={handleChange} placeholder={"Enter years of teaching experience"} min={"0"} required />
      <Input label={"Contact Number"} type={"tel"} name={"contactNumber"} value={formData.contactNumber} onChange={handleChange} placeholder={"Enter contact number"} required />
      <button type={"submit"} className="w-full bg-[#008080] text-white p-2 rounded hover:bg-teal-600 transition">Register</button>
    </form>
  );
};

export default TeacherForm;
