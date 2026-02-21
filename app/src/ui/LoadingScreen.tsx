import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    Animated,
    Easing,
    ImageBackground,
    StyleSheet,
    Text,
    View,
} from "react-native";

type Props = {
  progress?: number; // 0..1 if you have real progress
  label?: string;
};

export default function LoadingScreen({
  progress,
  label = "Booting game...",
}: Props) {
  const [fakeProgress, setFakeProgress] = useState(0);

  const p = typeof progress === "number" ? progress : fakeProgress;

  useEffect(() => {
    if (typeof progress === "number") return;

    let mounted = true;
    let v = 0;
    const id = setInterval(() => {
      if (!mounted) return;
      v = Math.min(0.9, v + (0.02 + Math.random() * 0.03));
      setFakeProgress(v);
    }, 180);

    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [progress]);

  // Shimmer animation
  const shimmerX = useRef(new Animated.Value(-1)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerX, {
          toValue: 1,
          duration: 1300,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(shimmerX, {
          toValue: -1,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [shimmerX]);

  // Bouncing dots
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  const bounce = (v: Animated.Value, delay: number) =>
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(v, { toValue: -6, duration: 180, useNativeDriver: true }),
        Animated.timing(v, { toValue: 0, duration: 180, useNativeDriver: true }),
        Animated.delay(420),
      ])
    );

  useEffect(() => {
    const a = bounce(dot1, 0);
    a.start();
    const b = bounce(dot2, 120);
    b.start();
    const c = bounce(dot3, 240);
    c.start();
    return () => {
      a.stop();
      b.stop();
      c.stop();
    };
  }, [dot1, dot2, dot3]);

  // Progress fill using scaleX
  const fillScale = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fillScale, {
      toValue: Math.max(0, Math.min(1, p)),
      duration: 160,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [p, fillScale]);

  const shimmerTranslate = shimmerX.interpolate({
    inputRange: [-1, 1],
    outputRange: [-220, 220],
  });

  const pctText = useMemo(() => `${Math.round(p * 100)}%`, [p]);

  return (
    <ImageBackground
    source={require("../../../assets/images/LoadingScreen.png")}
    style={styles.root}
    resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.title}>Dungeon Farm</Text>
          <Text style={styles.sub}>{label}</Text>

          <View style={styles.dotsRow}>
            <Animated.View style={[styles.dot, { transform: [{ translateY: dot1 }] }]} />
            <Animated.View style={[styles.dot, { transform: [{ translateY: dot2 }] }]} />
            <Animated.View style={[styles.dot, { transform: [{ translateY: dot3 }] }]} />
          </View>

          <View style={styles.barOuter}>
            <View style={styles.fillClip}>
              <Animated.View
                style={[styles.barFill, { transform: [{ scaleX: fillScale }] }]}
              />
            </View>

            <Animated.View
              pointerEvents="none"
              style={[styles.shimmer, { transform: [{ translateX: shimmerTranslate }] }]}
            />
          </View>

          <Text style={styles.pct}>{pctText}</Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    width: "92%",
    maxWidth: 720,
    borderRadius: 20,
    paddingVertical: 22,
    paddingHorizontal: 18,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  title: { color: "#fff", fontSize: 28, fontWeight: "800" },
  sub: { color: "rgba(255,255,255,0.75)", marginTop: 6, fontSize: 14 },
  dotsRow: { flexDirection: "row", gap: 8, marginTop: 14, marginBottom: 10 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.7)",
  },
  barOuter: {
    height: 16,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.10)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    position: "relative",
    marginTop: 6,
  },
  fillClip: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    right: 0,
    overflow: "hidden",
    alignItems: "flex-start",
  },
  barFill: {
    height: "100%",
    width: "100%",
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.45)",
  },
  shimmer: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 120,
    height: "100%",
    backgroundColor: "rgba(255,255,255,0.18)",
    opacity: 0.9,
  },
  pct: {
    marginTop: 10,
    color: "rgba(255,255,255,0.70)",
    fontSize: 12,
    textAlign: "right",
  },
});