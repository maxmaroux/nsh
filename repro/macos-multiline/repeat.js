for (const id of ["value", "board"]) {
  await app.type("id:"+id, ".");
  await app.keyboard.press("backspace");
  await app.keyboard.press("mod+right");
  await app.wait(150);
  for (let i = 0; i < 14; i++) {
    await app.keyboard.press("shift+enter");
    await app.keyboard.press("backspace");
  }
}
await app.wait(150);
