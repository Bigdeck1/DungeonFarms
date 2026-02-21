import React, { useEffect, useState } from "react";
import { View } from "react-native";
import LoadingScreen from "./LoadingScreen";
// import your WebView/Phaser game here

export default function GameScreen() {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Example fake boot sequence — replace with real steps later
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(1, p + 0.08);
      setProgress(p);
      if (p >= 1) {
        clearInterval(id);
        setReady(true);
      }
    }, 200);

    return () => clearInterval(id);
  }, []);

  if (!ready) {
    return <LoadingScreen progress={progress} label="Loading assets..." />;
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Your game WebView goes here */}
    </View>
  );
}