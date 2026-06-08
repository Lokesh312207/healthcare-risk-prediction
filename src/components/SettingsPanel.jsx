import React from "react";

function SettingsPanel({

  theme,
  setTheme

}) {

  return (

    <div
      style={{

        background:"var(--card)",

        padding:"40px",

        borderRadius:"25px",

        border:"1px solid var(--border)",

        boxShadow:"0 10px 30px var(--shadow)"
      }}
    >

      <h2
        style={{
          marginBottom:"30px",
          color:"var(--text)"
        }}
      >
        Settings
      </h2>

      <div
        style={{
          display:"flex",
          alignItems:"center",
          gap:"20px"
        }}
      >

        <h3
          style={{
            color:"var(--text)"
          }}
        >
          Theme :
        </h3>

        <button

          onClick={()=>

            setTheme(

              theme === "dark"
              ? "light"
              : "dark"
            )
          }

          style={{

            padding:"12px 25px",

            border:"none",

            borderRadius:"12px",

            background:

            theme === "dark"

            ?

            "#00c6ff"

            :

            "#111827",

            color:"white",

            cursor:"pointer",

            fontWeight:"600"
          }}
        >

          {

            theme === "dark"

            ?

            "Switch to Light"

            :

            "Switch to Dark"
          }

        </button>

      </div>

    </div>
  );
}

export default SettingsPanel;