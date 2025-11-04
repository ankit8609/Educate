import React , {useState} from "react";
import { PrimaryButton, DefaultButton, Stack, Text } from "@fluentui/react";
import TopHeader from "../Component/TopHeader";
import SignUpAs from "../Component/SignUpAs";

export default function App() {
  const [notCurrentUser , setNotCurrentUser] = useState(false);

  const sectionStyle = {
    marginTop:'30px',
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
    minHeight: '300px',
    borderRadius: '12px',
    
  };

  const glowLayer = {
    position: 'absolute',
    inset: 0,
    zIndex: 0, // glow behind everything
    pointerEvents: 'none',
    background: 'radial-gradient(circle at 30% 30%, rgba(0,128,128,0.9) 0%, rgba(0,128,128,0.45) 20%, rgba(0,128,128,0.12) 50%, rgba(0,128,128,0.02) 70%, transparent 100%)',
    filter: 'blur(40px) saturate(120%)',
    transform: 'translateZ(0)',
  };
  const glowLayer2 = {
    position: 'absolute',
    inset: 0,
    bottom:0,
    right:0,
    zIndex: 0, // glow behind everything
    pointerEvents: 'none',
    background: 'radial-gradient(circle at 100% 100%, rgba(0,128,128,0.9) 0%, rgba(0,128,128,0.45) 10%, rgba(0,128,128,0.12) 30%, rgba(0,128,128,0.02) 30%, transparent 100%)',
    filter: 'blur(40px) saturate(120%)',
    transform: 'translateZ(0)',
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 1, // ensures children are above glow
    padding: '40px',
    color: '#fff',
    height: ' 90vh'
  };
  return (<>
    <TopHeader notCurrentUser={notCurrentUser}/>
      <div className="flex flex-row mx-[100px] ">
        <div style={sectionStyle} className="signupSection">
          <div style={glowLayer}></div>
          <div style={glowLayer2}></div>
          <div style={contentStyle}> 
              <SignUpAs/>
            </div>
        </div>
      </div> 
    </>
  );
}
