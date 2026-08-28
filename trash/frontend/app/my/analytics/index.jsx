"use client";

import { useState, useEffect, useRef } from "react";

import Window from "./window";
import Store from "./store";

export default function Index() {
  const [panels, setPanels] = useState({});
  const [value, setValue] = useState("");

  const panelsDataRef = useRef([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/resourses/panels`, {
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((result) => {
        const n = {};
        result.forEach((b) => {
          n[b.title] = b.widgets;
        });
        setPanels(n);
        setValue(Object.keys(n)[0]);
        panelsDataRef.current = result;
      });
  }, []);

  return (
    <>
      <Store
        value={value}
        panels={panels}
        setPanels={setPanels}
        panelsDataRef={panelsDataRef}
      />
      <Window
        value={value}
        panels={panels}
        setValue={setValue}
        setPanels={setPanels}
        panelsDataRef={panelsDataRef}
      />
    </>
  );
}
