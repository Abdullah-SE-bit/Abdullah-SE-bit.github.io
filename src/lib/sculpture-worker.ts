import { sampleSculpture } from "./sculpture-geometry";

self.addEventListener("message", (event: MessageEvent<{ index: number; count: number }>) => {
  const { index, count } = event.data;
  const sculpture = sampleSculpture(index, count);
  const buffers = [sculpture.position.buffer, sculpture.normal.buffer, sculpture.samples.buffer];
  if (sculpture.triangles) buffers.push(sculpture.triangles.buffer);
  self.postMessage(sculpture, { transfer: buffers });
});
