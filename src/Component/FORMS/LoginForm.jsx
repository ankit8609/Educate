import React, { useState  } from "react";
import { supabase } from "../../../src/supabaseClient";
import Input from "../Inputs/Input.jsx";
import bcrypt from "bcryptjs";
import { useNavigate } from "react-router-dom";


const LoginForm = ({ goBack }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
   const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Check Teacher
      let { data: teacherData } = await supabase
        .from("teachers")
        .select("*")
        .eq("email", formData.email)
        .single();
      if (teacherData && bcrypt.compareSync(formData.password, teacherData.password)) {
        alert("Logged in as Teacher");
        console.log("Teacher:", teacherData);
        setLoading(false);
        navigate('/TeacherLandingPage')
        return;
      }

      // Check Parent
      let { data: parentData } = await supabase
        .from("parents")
        .select("*")
        .eq("email", formData.email)
        .single();
      if (parentData && bcrypt.compareSync(formData.password, parentData.password)) {
        alert("Logged in as Parent");
        console.log("Parent:", parentData);
        setLoading(false);
         navigate('/ParentLandingPage')
        return;
      }

      // Check Student
      let { data: studentData } = await supabase
        .from("students")
        .select("*")
        .eq("email", formData.email)
        .single();
      if (studentData && bcrypt.compareSync(formData.password, studentData.password)) {
        alert("Logged in as Student");
        console.log("Student:", studentData);
        setLoading(false);
        navigate('/StudentLandingPage')
        return;
      }

      alert("Invalid credentials");
    } catch (err) {
      console.error(err);
      alert("Something went wrong during login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="w-full max-w-md p-6 bg-white shadow-md rounded-md space-y-4">
      <h2 className="text-xl font-bold mb-4">Login</h2>

      <Input label={"Email ID"} type={"email"} name={"email"} value={formData.email} onChange={handleChange} placeholder={"Enter your email"} required />
      <Input label={"Password"} type={"password"} name={"password"} value={formData.password} onChange={handleChange} placeholder={"Enter your password"} required />

      <div className="flex justify-between items-center">
        <button type="button" onClick={goBack} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition">← Back</button>
        <button type="submit" disabled={loading} className="px-4 py-2 bg-[#008080] text-white rounded hover:bg-teal-600 transition">
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
