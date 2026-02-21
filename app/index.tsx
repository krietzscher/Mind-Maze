import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  Platform,
  Dimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons, Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "@/constants/colors";
import {
  SCENES,
  getRandomEvent,
  checkFailureEnding,
  type RandomEvent,
} from "@/lib/game-engine";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

type GamePhase = "intro" | "playing" | "random_event" | "ending";

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const webBottomInset = Platform.OS === "web" ? 34 : 0;
  const topInset = Platform.OS === "web" ? webTopInset : insets.top;
  const bottomInset = Platform.OS === "web" ? webBottomInset : insets.bottom;

  const [phase, setPhase] = useState<GamePhase>("intro");
  const [currentSceneId, setCurrentSceneId] = useState("intro");
  const [mental, setMental] = useState(100);
  const [trust, setTrust] = useState(50);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [gameTime, setGameTime] = useState(0);
  const [usedEventIds, setUsedEventIds] = useState<Set<string>>(new Set());
  const [pendingRandomEvent, setPendingRandomEvent] =
    useState<RandomEvent | null>(null);
  const [scenesVisited, setScenesVisited] = useState(0);
  const [actLabel, setActLabel] = useState("");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const introFade = useRef(new Animated.Value(1)).current;
  const textFade = useRef(new Animated.Value(1)).current;
  const choiceFadeA = useRef(new Animated.Value(0)).current;
  const choiceFadeB = useRef(new Animated.Value(0)).current;
  const mentalBarWidth = useRef(new Animated.Value(100)).current;
  const trustBarWidth = useRef(new Animated.Value(50)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const glowPulse = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fullTextRef = useRef("");

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (typingRef.current) clearTimeout(typingRef.current);
    };
  }, []);

  const startTimer = useCallback(() => {
    setGameTime(0);
    timerRef.current = setInterval(() => {
      setGameTime((prev) => prev + 1);
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const triggerShake = useCallback(() => {
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 8,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -8,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]).start();
  }, [shakeAnim]);

  const typeText = useCallback(
    (text: string, onComplete?: () => void) => {
      if (typingRef.current) clearTimeout(typingRef.current);

      fullTextRef.current = text;
      setDisplayedText("");
      setIsTyping(true);

      choiceFadeA.setValue(0);
      choiceFadeB.setValue(0);

      let i = 0;
      const typeChar = () => {
        if (i < text.length) {
          setDisplayedText(text.substring(0, i + 1));
          i++;
          typingRef.current = setTimeout(typeChar, 22);
        } else {
          setIsTyping(false);
          Animated.stagger(150, [
            Animated.timing(choiceFadeA, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
            Animated.timing(choiceFadeB, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
          ]).start();
          onComplete?.();
        }
      };
      typeChar();
    },
    [choiceFadeA, choiceFadeB]
  );

  const skipTypewriter = useCallback(() => {
    if (typingRef.current) clearTimeout(typingRef.current);
    setDisplayedText(fullTextRef.current);
    setIsTyping(false);
    Animated.stagger(150, [
      Animated.timing(choiceFadeA, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(choiceFadeB, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [choiceFadeA, choiceFadeB]);

  const animateBars = useCallback(
    (newMental: number, newTrust: number) => {
      Animated.parallel([
        Animated.timing(mentalBarWidth, {
          toValue: newMental,
          duration: 600,
          useNativeDriver: false,
        }),
        Animated.timing(trustBarWidth, {
          toValue: newTrust,
          duration: 600,
          useNativeDriver: false,
        }),
      ]).start();
    },
    [mentalBarWidth, trustBarWidth]
  );

  const getActLabel = (act: number) => {
    const labels: Record<number, string> = {
      1: "ACT I: THE DISCOVERY",
      2: "ACT II: THE DINNER",
      3: "ACT III: THE NIGHT",
      4: "ACT IV: THE UNRAVELING",
      5: "ACT V: THE TRUTH",
    };
    return labels[act] || "";
  };

  const showScene = useCallback(
    (sceneId: string) => {
      const scene = SCENES[sceneId];
      if (!scene) return;

      const newActLabel = getActLabel(scene.act);
      if (newActLabel !== actLabel) {
        setActLabel(newActLabel);
      }

      Animated.timing(textFade, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        setCurrentSceneId(sceneId);
        typeText(scene.text);
        Animated.timing(textFade, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
      });
    },
    [typeText, actLabel, textFade]
  );

  const handleStartGame = useCallback(() => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }

    Animated.timing(introFade, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      setPhase("playing");
      startTimer();
      setActLabel(getActLabel(1));
      showScene("intro");
    });
  }, [introFade, showScene, startTimer]);

  const handleChoice = useCallback(
    (choice: "A" | "B") => {
      if (isTyping) {
        skipTypewriter();
        return;
      }

      const scene = SCENES[currentSceneId];
      if (!scene) return;

      if (scene.isEnding) {
        setPhase("intro");
        stopTimer();
        setMental(100);
        setTrust(50);
        setScenesVisited(0);
        setUsedEventIds(new Set());
        setActLabel("");
        animateBars(100, 50);
        introFade.setValue(1);
        return;
      }

      const result = choice === "A" ? scene.choiceA : scene.choiceB;

      if (Platform.OS !== "web") {
        if (result.mentalChange < -10 || result.trustChange < -10) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        } else {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
      }

      const newMental = Math.max(0, Math.min(100, mental + result.mentalChange));
      const newTrust = Math.max(0, Math.min(100, trust + result.trustChange));
      setMental(newMental);
      setTrust(newTrust);
      animateBars(newMental, newTrust);
      setScenesVisited((prev) => prev + 1);

      if (result.mentalChange < -10 || result.trustChange < -10) {
        triggerShake();
      }

      const failureEnding = checkFailureEnding(newMental, newTrust);
      if (failureEnding) {
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
        stopTimer();
        setPhase("ending");
        showScene(failureEnding);
        return;
      }

      const nextScene = SCENES[result.nextScene];
      if (nextScene && scenesVisited > 2) {
        const randomEvent = getRandomEvent(nextScene.act, usedEventIds);
        if (randomEvent) {
          setPendingRandomEvent(randomEvent);
          setUsedEventIds((prev) => new Set(prev).add(randomEvent.id));
          setPhase("random_event");

          Animated.timing(textFade, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            typeText(randomEvent.text);
            Animated.timing(textFade, {
              toValue: 1,
              duration: 300,
              useNativeDriver: true,
            }).start();
          });

          if (Platform.OS !== "web") {
            Haptics.notificationAsync(
              Haptics.NotificationFeedbackType.Warning
            );
          }
          triggerShake();

          const rmMental = Math.max(
            0,
            Math.min(100, newMental + randomEvent.mentalChange)
          );
          const rmTrust = Math.max(
            0,
            Math.min(100, newTrust + randomEvent.trustChange)
          );
          setMental(rmMental);
          setTrust(rmTrust);
          animateBars(rmMental, rmTrust);

          setCurrentSceneId(result.nextScene);
          return;
        }
      }

      if (nextScene?.isEnding) {
        stopTimer();
        setPhase("ending");
      }

      showScene(result.nextScene);
    },
    [
      isTyping,
      currentSceneId,
      mental,
      trust,
      scenesVisited,
      usedEventIds,
      showScene,
      animateBars,
      triggerShake,
      stopTimer,
      skipTypewriter,
      introFade,
      textFade,
      typeText,
    ]
  );

  const dismissRandomEvent = useCallback(() => {
    if (isTyping) {
      skipTypewriter();
      return;
    }

    setPendingRandomEvent(null);
    setPhase("playing");
    showScene(currentSceneId);
  }, [isTyping, currentSceneId, showScene, skipTypewriter]);

  const currentScene = SCENES[currentSceneId];

  if (phase === "intro") {
    return (
      <View style={[styles.container, { paddingTop: topInset }]}>
        <StatusBar style="light" />
        <Animated.View
          style={[styles.introContainer, { opacity: introFade }]}
        >
          <LinearGradient
            colors={["#0a0a0a", "#1a0505", "#0a0a0a"]}
            style={StyleSheet.absoluteFill}
          />

          <View style={styles.introContent}>
            <Animated.View
              style={[
                styles.titleContainer,
                {
                  opacity: fadeAnim,
                  transform: [
                    {
                      translateY: fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [30, 0],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.titleMain}>RUMDERLAND</Text>
              <View style={styles.titleDivider} />
              <Text style={styles.titleSub}>A Psychological Thriller</Text>
            </Animated.View>

            <Animated.View style={[styles.storyBlock, { opacity: fadeAnim }]}>
              <Text style={styles.storyText}>
                You and your friends travel to a remote island for a weekend
                getaway. But everything falls apart when one of you is found
                dead.
              </Text>
              <Text style={[styles.storyText, { marginTop: 12 }]}>
                Karin, the youngest. A murderer walks among you. Suspicion turns
                friend against friend. You must uncover the truth before it's
                too late.
              </Text>
            </Animated.View>

            <View style={styles.objectiveBox}>
              <Feather name="target" size={16} color={Colors.accent} />
              <Text style={styles.objectiveText}>
                Uncover the killer's identity. Maintain your sanity and the
                group's trust. Every choice matters.
              </Text>
            </View>

            <Animated.Text
              style={[
                styles.quoteText,
                {
                  opacity: glowPulse.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.4, 0.9],
                  }),
                },
              ]}
            >
              "When fear whispers, will you listen or hide?"
            </Animated.Text>

            <Pressable
              onPress={handleStartGame}
              style={({ pressed }) => [
                styles.startButton,
                pressed && styles.startButtonPressed,
              ]}
              testID="start-button"
            >
              <Text style={styles.startButtonText}>BEGIN</Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={Colors.white}
              />
            </Pressable>
          </View>

          <Text
            style={[
              styles.copyright,
              { paddingBottom: bottomInset + 8 },
            ]}
          >
            Rumderland 2025
          </Text>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: topInset }]}>
      <StatusBar style="light" />
      <LinearGradient
        colors={["#0a0a0a", "#0d0808", "#0a0a0a"]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.topBar}>
        <View style={styles.statsContainer}>
          <View style={styles.statRow}>
            <Ionicons name="brain" size={14} color={Colors.mental} />
            <Text style={styles.statLabel}>MIND</Text>
            <View style={styles.barContainer}>
              <Animated.View
                style={[
                  styles.barFill,
                  styles.mentalFill,
                  {
                    width: mentalBarWidth.interpolate({
                      inputRange: [0, 100],
                      outputRange: ["0%", "100%"],
                    }),
                  },
                ]}
              />
            </View>
            <Text
              style={[
                styles.statValue,
                mental <= 25 && styles.statValueDanger,
              ]}
            >
              {mental}
            </Text>
          </View>
          <View style={styles.statRow}>
            <Ionicons name="people" size={14} color={Colors.trust} />
            <Text style={styles.statLabel}>TRUST</Text>
            <View style={styles.barContainer}>
              <Animated.View
                style={[
                  styles.barFill,
                  styles.trustFill,
                  {
                    width: trustBarWidth.interpolate({
                      inputRange: [0, 100],
                      outputRange: ["0%", "100%"],
                    }),
                  },
                ]}
              />
            </View>
            <Text
              style={[
                styles.statValue,
                trust <= 25 && styles.statValueDanger,
              ]}
            >
              {trust}
            </Text>
          </View>
        </View>

        <View style={styles.timerContainer}>
          <Feather name="clock" size={12} color={Colors.textMuted} />
          <Text style={styles.timerText}>{formatTime(gameTime)}</Text>
        </View>
      </View>

      {!!actLabel && (
        <View style={styles.actLabelContainer}>
          <Text style={styles.actLabelText}>{actLabel}</Text>
        </View>
      )}

      <Animated.View
        style={[
          styles.gameContent,
          { transform: [{ translateX: shakeAnim }] },
        ]}
      >
        {phase === "random_event" && (
          <View style={styles.randomEventBadge}>
            <Ionicons name="flash" size={12} color={Colors.warning} />
            <Text style={styles.randomEventLabel}>INTRUSIVE THOUGHT</Text>
          </View>
        )}

        <Animated.View style={[styles.dialogueContainer, { opacity: textFade }]}>
          <Pressable onPress={isTyping ? skipTypewriter : undefined}>
            <Text style={styles.dialogueText}>{displayedText}</Text>
          </Pressable>
          {isTyping && (
            <View style={styles.typingIndicator}>
              <View style={[styles.typingDot, styles.typingDot1]} />
              <View style={[styles.typingDot, styles.typingDot2]} />
              <View style={[styles.typingDot, styles.typingDot3]} />
            </View>
          )}
        </Animated.View>

        <View style={[styles.choicesContainer, { paddingBottom: bottomInset + 16 }]}>
          {phase === "random_event" ? (
            <Animated.View style={{ opacity: choiceFadeA }}>
              <Pressable
                onPress={dismissRandomEvent}
                style={({ pressed }) => [
                  styles.choiceButton,
                  styles.choiceButtonEvent,
                  pressed && styles.choiceButtonPressed,
                ]}
                disabled={isTyping}
                testID="continue-button"
              >
                <Text style={styles.choiceText}>Continue...</Text>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={Colors.warning}
                />
              </Pressable>
            </Animated.View>
          ) : (
            currentScene && (
              <>
                <Animated.View style={{ opacity: choiceFadeA }}>
                  <Pressable
                    onPress={() => handleChoice("A")}
                    style={({ pressed }) => [
                      styles.choiceButton,
                      pressed && styles.choiceButtonPressed,
                    ]}
                    disabled={isTyping && displayedText.length < 20}
                    testID="choice-a"
                  >
                    <Text style={styles.choiceText}>
                      {currentScene.choiceA.label}
                    </Text>
                    {!currentScene.isEnding && (
                      <View style={styles.choiceImpact}>
                        {currentScene.choiceA.mentalChange !== 0 && (
                          <View style={styles.impactChip}>
                            <Ionicons
                              name="brain"
                              size={10}
                              color={
                                currentScene.choiceA.mentalChange > 0
                                  ? Colors.mental
                                  : Colors.danger
                              }
                            />
                          </View>
                        )}
                        {currentScene.choiceA.trustChange !== 0 && (
                          <View style={styles.impactChip}>
                            <Ionicons
                              name="people"
                              size={10}
                              color={
                                currentScene.choiceA.trustChange > 0
                                  ? Colors.trust
                                  : Colors.danger
                              }
                            />
                          </View>
                        )}
                      </View>
                    )}
                  </Pressable>
                </Animated.View>

                <Animated.View style={{ opacity: choiceFadeB }}>
                  <Pressable
                    onPress={() => handleChoice("B")}
                    style={({ pressed }) => [
                      styles.choiceButton,
                      pressed && styles.choiceButtonPressed,
                    ]}
                    disabled={isTyping && displayedText.length < 20}
                    testID="choice-b"
                  >
                    <Text style={styles.choiceText}>
                      {currentScene.choiceB.label}
                    </Text>
                    {!currentScene.isEnding && (
                      <View style={styles.choiceImpact}>
                        {currentScene.choiceB.mentalChange !== 0 && (
                          <View style={styles.impactChip}>
                            <Ionicons
                              name="brain"
                              size={10}
                              color={
                                currentScene.choiceB.mentalChange > 0
                                  ? Colors.mental
                                  : Colors.danger
                              }
                            />
                          </View>
                        )}
                        {currentScene.choiceB.trustChange !== 0 && (
                          <View style={styles.impactChip}>
                            <Ionicons
                              name="people"
                              size={10}
                              color={
                                currentScene.choiceB.trustChange > 0
                                  ? Colors.trust
                                  : Colors.danger
                              }
                            />
                          </View>
                        )}
                      </View>
                    )}
                  </Pressable>
                </Animated.View>
              </>
            )
          )}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  introContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  introContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    maxWidth: 500,
    width: "100%",
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  titleMain: {
    fontFamily: "SpaceMono_700Bold",
    fontSize: 36,
    color: Colors.accent,
    letterSpacing: 8,
    textAlign: "center",
  },
  titleDivider: {
    width: 60,
    height: 1,
    backgroundColor: Colors.accent,
    marginVertical: 16,
    opacity: 0.5,
  },
  titleSub: {
    fontFamily: "SpaceMono_400Regular",
    fontSize: 12,
    color: Colors.textMuted,
    letterSpacing: 4,
    textTransform: "uppercase",
  },
  storyBlock: {
    marginBottom: 24,
  },
  storyText: {
    fontFamily: "SpaceMono_400Regular",
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 22,
    textAlign: "center",
  },
  objectiveBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: Colors.accentGlow,
    borderWidth: 1,
    borderColor: Colors.accentDim,
    borderRadius: 8,
    padding: 14,
    marginBottom: 24,
    gap: 10,
  },
  objectiveText: {
    fontFamily: "SpaceMono_400Regular",
    fontSize: 11,
    color: Colors.textPrimary,
    lineHeight: 18,
    flex: 1,
  },
  quoteText: {
    fontFamily: "SpaceMono_400Regular",
    fontSize: 12,
    color: Colors.accent,
    fontStyle: "italic",
    textAlign: "center",
    marginBottom: 32,
  },
  startButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 4,
    gap: 8,
  },
  startButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
  startButtonText: {
    fontFamily: "SpaceMono_700Bold",
    fontSize: 14,
    color: Colors.white,
    letterSpacing: 4,
  },
  copyright: {
    fontFamily: "SpaceMono_400Regular",
    fontSize: 10,
    color: Colors.textMuted,
    textAlign: "center",
    paddingBottom: 8,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  statsContainer: {
    flex: 1,
    gap: 6,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  statLabel: {
    fontFamily: "SpaceMono_700Bold",
    fontSize: 9,
    color: Colors.textMuted,
    width: 38,
    letterSpacing: 1,
  },
  barContainer: {
    flex: 1,
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: "hidden",
    maxWidth: 140,
  },
  barFill: {
    height: "100%",
    borderRadius: 3,
  },
  mentalFill: {
    backgroundColor: Colors.mental,
  },
  trustFill: {
    backgroundColor: Colors.trust,
  },
  statValue: {
    fontFamily: "SpaceMono_700Bold",
    fontSize: 10,
    color: Colors.textSecondary,
    width: 24,
    textAlign: "right",
  },
  statValueDanger: {
    color: Colors.danger,
  },
  timerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingTop: 2,
  },
  timerText: {
    fontFamily: "SpaceMono_400Regular",
    fontSize: 11,
    color: Colors.textMuted,
  },
  actLabelContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  actLabelText: {
    fontFamily: "SpaceMono_700Bold",
    fontSize: 10,
    color: Colors.accent,
    letterSpacing: 3,
    opacity: 0.7,
  },
  gameContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  randomEventBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(230, 126, 34, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(230, 126, 34, 0.3)",
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 12,
    gap: 6,
  },
  randomEventLabel: {
    fontFamily: "SpaceMono_700Bold",
    fontSize: 9,
    color: Colors.warning,
    letterSpacing: 2,
  },
  dialogueContainer: {
    flex: 1,
    justifyContent: "center",
    paddingBottom: 20,
  },
  dialogueText: {
    fontFamily: "SpaceMono_400Regular",
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 24,
  },
  typingIndicator: {
    flexDirection: "row",
    gap: 4,
    marginTop: 12,
  },
  typingDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.accent,
  },
  typingDot1: {
    opacity: 0.3,
  },
  typingDot2: {
    opacity: 0.6,
  },
  typingDot3: {
    opacity: 0.9,
  },
  choicesContainer: {
    gap: 10,
    paddingTop: 8,
  },
  choiceButton: {
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: 6,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  choiceButtonEvent: {
    borderColor: "rgba(230, 126, 34, 0.3)",
  },
  choiceButtonPressed: {
    backgroundColor: Colors.bgCardHover,
    borderColor: Colors.accent,
    transform: [{ scale: 0.98 }],
  },
  choiceText: {
    fontFamily: "SpaceMono_400Regular",
    fontSize: 13,
    color: Colors.textPrimary,
    flex: 1,
    lineHeight: 20,
  },
  choiceImpact: {
    flexDirection: "row",
    gap: 4,
    marginLeft: 8,
  },
  impactChip: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
    alignItems: "center",
    justifyContent: "center",
  },
});
