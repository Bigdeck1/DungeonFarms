import { Pressable, StyleSheet, Text, View } from "react-native";

function Btn({ label, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        disabled && styles.btnDisabled,
        pressed && !disabled && styles.btnPressed,
      ]}
    >
      <Text style={styles.btnText}>{label}</Text>
    </Pressable>
  );
}

export default function HudOverlay({
  enabled,
  onAttack,
  onSkill1,
  onSkill2,
  onPotion,
  onToggleScene
}) {
  return (
    <View pointerEvents="box-none" style={styles.overlay}>
      <View style={styles.left}>
        <Btn label="Dungeon" onPress={onToggleScene} disabled={!enabled} />
      </View>

      <View style={styles.right}>
        <Btn label="Skill 1" onPress={onSkill1} disabled={!enabled} />
        <Btn label="Skill 2" onPress={onSkill2} disabled={!enabled} />
        <Btn label="Potion" onPress={onPotion} disabled={!enabled} />
        <Btn label="Attack" onPress={onAttack} disabled={!enabled} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    left: 0, right: 0, top: 0, bottom: 0,
    justifyContent: "space-between",
    flexDirection: "row",
    padding: 14,
  },
  left: { justifyContent: "flex-end" },
  right: { justifyContent: "flex-end", gap: 10, alignItems: "flex-end" },
  btn: {
    width: 110,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
  },
  btnPressed: { transform: [{ scale: 0.98 }] },
  btnDisabled: { opacity: 0.4 },
  btnText: { color: "#fff", fontWeight: "700" },
});