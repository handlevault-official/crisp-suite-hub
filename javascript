document.getElementById("downloadIdeaBtn").addEventListener("click", () => {
  const cue = moodInput.value.trim();
  const hasInvite =
    activeApp.tags.includes("invites") ||
    /invite|party|event|bday|birthday|card|letter/i.test(cue);

  const chosenStoreUrl = hasInvite ? HUB.gumroad : HUB.kofi;
  const chosenStoreLabel = hasInvite
    ? "Gumroad (10 Invite Letters / Render)"
    : "Ko-fi (10 ZIP Planners / Render)";

  const content = [
    `Blueprint App: ${activeApp.name} (${activeApp.url})`,
    `DNA: ${activeApp.tags.join(" + ")}`,
    `Style / Event Cue: ${cue || "Default Spark"}`,
    `Concept: ${conceptTitle.textContent}`,
    `Details: ${conceptDesc.textContent}`,
    `Kunin / I-render dito: ${chosenStoreLabel} -> ${chosenStoreUrl}`
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${activeApp.id}-idea.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
