"use client";

import { useEffect, useState } from "react";

export default function Timer() {
  // Start empty to avoid a server/client hydration mismatch on the timestamp;
  // the clock fills in after mount.
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleString());
    tick();
    const intervalId = setInterval(tick, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return <p className="App-clock">{time ? `${time}.` : ""}</p>;
}
