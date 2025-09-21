interface ScrollyStep {
  title: string;
  description: string;
  center: [number, number];
  zoom: number;
  bearing?: number;
  pitch?: number;
  duration?: number;
}

export const scrollySteps: ScrollyStep[] = [
  {
    title: "Welcome to PulseNet",
    description: "Real-time disaster intelligence powered by global data streams and community insights.",
    center: [20, 20],
    zoom: 1.5,
    duration: 3000
  },
  {
    title: "Cyclone Tracking",
    description: "Advanced wind pattern analysis reveals the formation and path of tropical cyclones across the Pacific.",
    center: [140, 20],
    zoom: 4,
    duration: 2500
  },
  {
    title: "Heatwave Detection",
    description: "Temperature anomalies are tracked in real-time across urban centers, identifying dangerous heat zones.",
    center: [-95, 35],
    zoom: 5,
    duration: 2500
  },
  {
    title: "Community Intelligence",
    description: "Local reports from communities worldwide provide ground-truth data for rapid response coordination.",
    center: [77.5946, 12.9716],
    zoom: 8,
    duration: 2500
  },
  {
    title: "Global Resilience",
    description: "Together, we build a more resilient world through shared knowledge and proactive disaster management.",
    center: [0, 20],
    zoom: 2,
    duration: 3000
  }
];