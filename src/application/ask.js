export async function ask(question, queries, classify, execute) {
  const key = Object.hasOwn(queries, question)
    ? question
    : await classify(question);
  if (!Object.hasOwn(queries, key)) throw Error("Unsupported question");
  return execute(queries[key]);
}
