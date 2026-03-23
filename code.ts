const selection = figma.currentPage.selection;

const expectedNames = ["Ultralight-S", "left-margin-Ultralight-S", "right-margin-Ultralight-S"];

if (selection.length !== 3) {
  figma.closePlugin(`Please select exactly 3 layers: ${expectedNames.join(", ")}`);
} else {
  const selected = new Map<string, SceneNode>();
  for (const node of selection) {
    selected.set(node.name, node);
  }

  const missing = expectedNames.filter(name => !selected.has(name));
  if (missing.length > 0) {
    figma.closePlugin(`Missing expected layers: ${missing.join(", ")}`);
  } else {
    const weights: { weight: string; offset: number }[] = [
      { weight: "Regular", offset: 900 },
      { weight: "Black", offset: 2380 },
    ];

    const clones: SceneNode[] = [];

    for (const { weight, offset } of weights) {
      for (const name of expectedNames) {
        const node = selected.get(name)!;
        const clone = node.clone();
        clone.name = node.name.replace("Ultralight", weight);
        clone.x = node.x + offset;
        clone.y = node.y;

        if (node.parent) {
          node.parent.appendChild(clone);
        }
        clones.push(clone);
      }
    }

    figma.currentPage.selection = clones;
    figma.viewport.scrollAndZoomIntoView(clones);
    figma.closePlugin(`Created ${clones.map(c => c.name).join(", ")}.`);
  }
}
