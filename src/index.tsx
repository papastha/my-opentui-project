import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";

function App() {
  return (
    <box flexGrow={1}>
      <image source="./bg/background.jpg" width="100%" height="100%" fit="cover" />
      <box
        position="absolute"
        top={0} left={0}
        width="100%" height="100%" alignItems="center" justifyContent="center"
      >
        <text fg="#ffffff">pasta's pomodoro</text>
        <text fg="#ffffff">25:00</text>
        <text fg="#ffffff">start reset</text>
      </box>
    </box>
  );
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
