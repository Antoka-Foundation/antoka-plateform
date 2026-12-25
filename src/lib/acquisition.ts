export function source(value: unknown) {
  return typeof value === "string" &&
    ["linkedin", "email", "partenaire", "site"].includes(value)
    ? value
    : "site";
}
