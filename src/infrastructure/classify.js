export async function classify(key) {
  const res = await fetch("http://127.0.0.1:11434/api/generate", {
    method: "POST",
    body: JSON.stringify({
      model: process.env.MODEL || "llama3.2",
      stream: false,
      prompt:
        "Choose one word only: levels, total, errors. Which query answers this question? " +
        key,
    }),
  });
  return (await res.json()).response.trim().toLowerCase();
}
