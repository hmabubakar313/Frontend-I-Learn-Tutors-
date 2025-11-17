export default function getUserGreeting(): string {
  const now = new Date();

  const hour = now.getHours();

  if (hour >= 5 && hour < 12) return "greetings.morning";
  if (hour >= 12 && hour < 17) return "greetings.afternoon";
  if (hour >= 17 && hour < 21) return "greetings.evening";

  return "greetings.night";
}
