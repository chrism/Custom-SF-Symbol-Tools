const selection = figma.currentPage.selection;

if (selection.length !== 1) {
  figma.closePlugin("Please select exactly one layer.");
} else {
  const node = selection[0];
  const namePattern = /^Ultralight-S$/;

  if (!namePattern.test(node.name)) {
    figma.closePlugin(`Layer name "${node.name}" doesn't match the expected format "Ultralight-S".`);
  } else {
    const duplicates: { weight: string; offset: number }[] = [
      { weight: "Regular", offset: 900 },
      { weight: "Black", offset: 2380 },
    ];

    const clones: SceneNode[] = [];
    for (const { weight, offset } of duplicates) {
      const clone = node.clone();
      clone.name = node.name.replace("Ultralight", weight);
      clone.x = node.x + offset;
      clone.y = node.y;

      if (node.parent) {
        node.parent.appendChild(clone);
      }
      clones.push(clone);
    }

    figma.currentPage.selection = clones;
    figma.viewport.scrollAndZoomIntoView(clones);
    figma.closePlugin(`Created ${clones.map(c => c.name).join(", ")}.`);
  }
}
