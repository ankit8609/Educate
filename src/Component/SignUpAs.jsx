import React, { useState, useCallback } from "react";
import SignupCard from "./SignupCard";
import student from "../../img/Student.png";
import parents from "../../img/Parents.png";
import teacher from "../../img/Teacher.png";
import alreadyUser from "../../img/AlreadyUser.png"
import ParentForm from "../Component/FORMS/ParentForm.jsx";
import StudentForm from "../Component/FORMS/StudentForm.jsx";
import TeacherForm from "../Component/FORMS/TeacherForm.jsx";
import LoginForm from "../Component/FORMS/LoginForm.jsx"; // create this form

const persona = [
  {
    role: "Student",
    img: student,
    description: "Access courses, track your progress, and enhance your learning experience.",
  },
  {
    role: "Teacher",
    img: teacher,
    description: "Create lessons, manage students, and track performance easily.",
  },
  {
    role: "Parents",
    img: parents,
    description: "Monitor your child's progress and support their learning journey.",
  },
  {
    role: "ExsistingUser",
    img:  alreadyUser,
    description: "Login to access your account and continue learning.",
  },
];

const SignUpAs = () => {
  const [hoveredCard, setHoveredCard] = useState(persona[0].role);
  const [selectedForm, setSelectedForm] = useState(null);
  const [animateKey, setAnimateKey] = useState(0);
  const [isLogin, setIsLogin] = useState(false); // new state

  const activeImg = {
    Student: student,
    Parents: parents,
    Teacher: teacher,
    ExsistingUser: alreadyUser, // add this
  };

  const handleHover = useCallback((role) => {
    setHoveredCard(role);
    setAnimateKey((prev) => prev + 1);
  }, []);

  const openForm = useCallback((role) => {
    setHoveredCard(role);
    if (role === "ExsistingUser") {
      setIsLogin(true);
    } else {
      setSelectedForm(role);
      setIsLogin(false);
    }
  }, []);

  const goBack = useCallback(() => {
    setSelectedForm(null);
    setIsLogin(false);
  }, []);

  const renderForm = useCallback(() => {
    switch (selectedForm) {
      case "Student":
        return <StudentForm />;
      case "Teacher":
        return <TeacherForm />;
      case "Parents":
        return <ParentForm />;
      default:
        return null;
    }
  }, [selectedForm]);

  const hoveredDescription =
    persona.find((p) => p.role === hoveredCard)?.description || "";

  // Two-column layout if login is active
  if (isLogin) {
    return (
      <div className="h-full flex gap-[15px]">
        {/* Left half: persona preview + signup cards */}
        <div className="w-1/2 flex flex-col justify-between gap-4 p-4">
          <h2 className="text-left">Sign up as "{hoveredCard}"</h2>
          <p className="text-gray-600 text-sm mb-2">{hoveredDescription}</p>
          <img
            key={animateKey}
            src={activeImg[hoveredCard]}
            alt={hoveredCard}
            className="w-[200px] mx-auto animate-[wiggle_1s_ease-in-out_infinite]"
            // style={{objectFit:'cover'}}
          />
          <div className="grid grid-cols-3 grid-rows-1 gap-[15px] mt-4">
            {persona.slice(0, 3).map(({ role, description, img }) => (
              <div
                key={role}
                onMouseEnter={() => handleHover(role)}
                onMouseLeave={() => setHoveredCard(persona[0].role)}
                onClick={() => openForm(role)}
              >
                <SignupCard signupAs={role} description={description} img={img} />
              </div>
            ))}
          </div>
        </div>

        {/* Right half: Login form */}
        <div className="w-1/2 flex flex-col justify-center items-center p-4">
          <LoginForm goBack={goBack} />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col justify-end gap-[20px]">
      {/* Persona preview or form */}
      <div className="w-full">
        {selectedForm ? (
          <div>
            <h2>Sign up as "{selectedForm}"</h2>
            {renderForm()}
            <button
              onClick={goBack}
              className="mt-4 px-4 py-2 bg-[#008080] text-white rounded hover:bg-teal-600 transition"
            >
              ← Back
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-left">Sign up as "{hoveredCard}"</h2>
            <p className="text-gray-600 text-sm mb-2">{hoveredDescription}</p>
            {activeImg[hoveredCard] && (
              <img
                key={animateKey}
                src={activeImg[hoveredCard]}
                alt={hoveredCard}
                className="w-[200px] h-[200px] block mx-auto animate-[wiggle_1s_ease-in-out_infinite]"
                style={{objectFit:'cover'}}
              />
            )}
          </>
        )}
      </div>

      {!selectedForm && (
        <div>
          <h1 className="text-[#008080]">Start Your Journey with us</h1>
          <p className="text-[#008080]">Choose your choice to sign up as :</p>
        </div>
      )}

      {!selectedForm && !isLogin && (
        <div className="grid grid-cols-2 gap-[15px]">
          {persona.map(({ role, description, img }) => (
            <div
              key={role}
              onMouseEnter={() => handleHover(role)}
              onMouseLeave={() => setHoveredCard(persona[0].role)}
              onClick={() => openForm(role)}
            >
              <SignupCard signupAs={role} description={description} img={img} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SignUpAs;
