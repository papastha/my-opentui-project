import { createCliRenderer, BoxRenderable, TextRenderable, ImageRenderable } from "@opentui/core";

const renderer = await createCliRenderer({ exitOnCtrlC: true });

const background = new ImageRenderable(renderer, {
  source: "./bg/backgrond.jpg",
  width: "100%",
  height: "100%",
  fit: "cover"
});

renderer.root.add(background);

const box = new BoxRenderable(renderer, {
  width: "100%",
  height: "100%",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  gap: 1
})

renderer.root.add(box);

const title = new TextRenderable(renderer, {
  content: "Pastadoro",
  fg: "#000000"
})

const clock = new TextRenderable(renderer, {
  content: "25:00",
  fg: "#000000"
})

const controls = new TextRenderable(renderer, {
  content: "[ SPACE ] start / pause\n[ R ] reset",
  fg: "#000000"
})

box.add(title);
box.add(clock);
box.add(controls);

renderer.start()