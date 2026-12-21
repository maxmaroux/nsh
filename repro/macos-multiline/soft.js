for (const id of ["value", "board"]) {
  const selector = "id:" + id;
  await app.type(selector, ".");
  await app.keyboard.press("backspace");
  await app.keyboard.press("mod+right");
  await app.wait(150);
  const height=app.layout(selector).height;
  let n=0;
  while (app.layout(selector).height===height && n<15) {
    await app.keyboard.press("w");
    n++;
  }
  console.log("SOFT", id, n, height, app.layout(selector).height);
  for(let i=0;i<13;i++){
    await app.keyboard.press("backspace");
    await app.keyboard.press("w");
  }
}
await app.wait(180);
