import React, { useState , useEffect } from "react";
import { IconButton, Persona, PersonaSize } from "@fluentui/react";

const Header = (props) => {
  const [darkMode, setDarkMode] = useState(false);
 

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <header className="w-full bg-[#008080] font-[poppins] shadow-md px-[100px]">
      <div className="max-w-7xl  flex items-center" style={{justifyContent: props.notCurrentUser === false ? 'flex-start' : 'space-between'}}>
        {/* Logo */}
        <h1 className="text-2xl font-bold  text-[white]">
          Educate
        </h1>

{props.notCurrentUser === true && <div className="flex items-center space-x-4">
          {/* Theme Toggle Icon */}
          <IconButton
            iconProps={{ iconName: darkMode ? "Sunny" : "ClearNight" }}
            title="Toggle Theme"
            ariaLabel="Toggle Theme"
            onClick={() => setDarkMode(!darkMode)}
          />

          {/* User Profile Icon */}
          <Persona
            text="Ankit S."
            size={PersonaSize.size32}
            hidePersonaDetails={true}
          />
        </div> }
        
      </div>
    </header>
  );
};

export default Header;
