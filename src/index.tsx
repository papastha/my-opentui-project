import { createCliRenderer } from "@opentui/core";
import { createRoot } from "@opentui/react";

function App() {
  return (
    <box flexGrow={1}>
      <image source="./bg/background.jpg" width="100%" height="100%" fit="cover" />
    </box>
  );
}

const renderer = await createCliRenderer();
createRoot(renderer).render(<App />);
