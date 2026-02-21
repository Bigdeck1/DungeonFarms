import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import LoadingScreen from "../src/ui/LoadingScreen";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/game"); // go to your main game route
    }, 2500); // match your loading duration

    return () => clearTimeout(timer);
  }, [router]);

  return <LoadingScreen />;
}