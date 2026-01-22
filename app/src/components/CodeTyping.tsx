"use client";

import { Typewriter } from "react-simple-typewriter";

export default function CodeTyping() {
  return (
    <pre
      style={{
        background: "#0B2545",
        padding: "1.5rem",
        borderRadius: "12px",
        marginTop: "2rem",
        color: "#8DA9C4",
        fontSize: "0.9rem",
      }}
    >
      <Typewriter
        words={[
          "const business = build({",
          "  automation: true,",
          "  scalability: true,",
          "  realResults: true",
          "});",
        ]}
        loop={0}
        cursor
        cursorStyle="_"
        typeSpeed={50}
        deleteSpeed={30}
        delaySpeed={1200}
      />
    </pre>
  );
}
