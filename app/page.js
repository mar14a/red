"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch(
          `https://api.jsonbin.io/v3/b/${process.env.NEXT_PUBLIC_JSONBIN_ID}`,
          {
            headers: {
              "X-Master-Key": process.env.NEXT_PUBLIC_JSONBIN_KEY,
            },
          }
        );

        const json = await res.json();
        setData(json.record);
      } catch (err) {
        console.error(err);
      }
    }

    loadData();
  }, []);

  // 🔵 Redirección automática
  useEffect(() => {
    if (data) {
      setTimeout(() => {
        window.location = data.url[0].urls;
      }, 3000);
    }
  }, [data]);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "2rem",
      }}
    >
      Cargando...
    </div>
  );
}
