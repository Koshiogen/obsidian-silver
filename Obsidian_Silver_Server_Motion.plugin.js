/**
 * @name Obsidian Silver Server Motion
 * @author Koshiogen
 * @version 1.0.0
 * @description Keeps the selected server rim moving and makes the 48x48 server icon enter from the side of the pointer.
 */

module.exports = class ObsidianSilverServerMotion {
  getName() { return "Obsidian Silver Server Motion"; }
  getAuthor() { return "Koshiogen"; }
  getVersion() { return "1.0.0"; }
  getDescription() {
    return "Coordinates the outer 48x48 server frame and its nested 40x40 icon. The frame and icon move as one unit.";
  }

  constructor() {
    this.records = new WeakMap();
    this.observer = null;
    this.scanQueued = false;
    this.handleClick = this.handleClick.bind(this);
    this.handleMutations = this.handleMutations.bind(this);
    this.itemSelector = 'div[role="treeitem"][data-list-item-id^="guildsnav___"]';
    this.outerSelector = 'svg[class*="shiftSVG_"]';
  }

  isServerItem(item) {
    if (!item || !item.matches(this.itemSelector)) return false;
    const id = item.getAttribute("data-list-item-id") || "";
    return id.startsWith("guildsnav___") &&
      id !== "guildsnav___home" &&
      id !== "guildsnav___create-join-button" &&
      id !== "guildsnav___guild-discover-button";
  }

  getOuterSvg(item) {
    // Confirmed Discord structure:
    // outer SVG 48x48 > foreignObject > wrapper 40x40 > inner SVG
    // > foreignObject > div[data-dnd-name] > div.wrapper_JJ-hgR[role=treeitem].
    const innerSvg = item.closest("svg");
    const outerSvg = innerSvg?.parentElement?.closest(this.outerSelector);
    if (!outerSvg || outerSvg === innerSvg) return null;
    return outerSvg;
  }

  getEntrySide(rect, x, y) {
    const distances = [
      ["left", Math.abs(x - rect.left)],
      ["right", Math.abs(rect.right - x)],
      ["top", Math.abs(y - rect.top)],
      ["bottom", Math.abs(rect.bottom - y)]
    ];
    distances.sort((a, b) => a[1] - b[1]);
    return distances[0][0];
  }

  attach(outerSvg, item) {
    const existing = this.records.get(outerSvg);
    if (existing) {
      existing.item = item;
      outerSvg.setAttribute("data-obsidian-server-outer", "true");
      return;
    }

    const record = { item };
    const onEnter = event => {
      const rect = outerSvg.getBoundingClientRect();
      const side = this.getEntrySide(rect, event.clientX, event.clientY);

      // One transform is applied to the outer SVG. Its 40x40 image is nested
      // inside it, so both pieces enter together without a doubled offset.
      outerSvg.setAttribute("data-obsidian-entry-side", side);
      record.item?.setAttribute("data-obsidian-entry-side", side);
    };

    const onLeave = () => {
      outerSvg.removeAttribute("data-obsidian-entry-side");
      record.item?.removeAttribute("data-obsidian-entry-side");
    };

    record.onEnter = onEnter;
    record.onLeave = onLeave;
    this.records.set(outerSvg, record);

    outerSvg.setAttribute("data-obsidian-server-outer", "true");
    outerSvg.addEventListener("pointerenter", onEnter);
    outerSvg.addEventListener("pointerleave", onLeave);
  }

  scan() {
    if (!document.body) return;

    document.querySelectorAll(this.itemSelector).forEach(item => {
      if (!this.isServerItem(item)) return;
      const outerSvg = this.getOuterSvg(item);
      if (outerSvg) this.attach(outerSvg, item);
    });

    this.syncSelected();
  }

  scheduleScan() {
    if (this.scanQueued) return;
    this.scanQueued = true;
    Promise.resolve().then(() => {
      this.scanQueued = false;
      this.scan();
    });
  }

  markSelected(item) {
    if (!this.isServerItem(item)) return;
    const selectedOuter = this.getOuterSvg(item);
    if (!selectedOuter) return;

    document.querySelectorAll('svg[data-obsidian-server-outer="true"][data-obsidian-selected="true"]')
      .forEach(svg => {
        if (svg !== selectedOuter) svg.removeAttribute("data-obsidian-selected");
      });

    selectedOuter.setAttribute("data-obsidian-server-outer", "true");
    selectedOuter.setAttribute("data-obsidian-selected", "true");
  }

  syncSelected() {
    if (!document.body) return;
    const selectedItems = Array.from(document.querySelectorAll(this.itemSelector))
      .filter(item => this.isServerItem(item) && (
        item.getAttribute("aria-selected") === "true" ||
        item.getAttribute("aria-current") === "page" ||
        item.getAttribute("data-selected") === "true"
      ));

    if (selectedItems.length) this.markSelected(selectedItems[0]);
  }

  handleClick(event) {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const item = target?.closest(this.itemSelector);
    if (item && this.isServerItem(item)) this.markSelected(item);
  }

  handleMutations() {
    this.scheduleScan();
  }

  start() {
    this.scan();
    document.addEventListener("click", this.handleClick, true);

    if (document.body) {
      this.observer = new MutationObserver(this.handleMutations);
      this.observer.observe(document.body, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["aria-selected", "aria-current", "data-selected"]
      });
    }
  }

  stop() {
    document.removeEventListener("click", this.handleClick, true);
    this.observer?.disconnect();
    this.observer = null;

    document.querySelectorAll('svg[data-obsidian-server-outer="true"]').forEach(svg => {
      const record = this.records.get(svg);
      if (record) {
        svg.removeEventListener("pointerenter", record.onEnter);
        svg.removeEventListener("pointerleave", record.onLeave);
      }
      svg.removeAttribute("data-obsidian-server-outer");
      svg.removeAttribute("data-obsidian-selected");
      svg.removeAttribute("data-obsidian-entry-side");
    });

    document.querySelectorAll(this.itemSelector).forEach(item => {
      item.removeAttribute("data-obsidian-entry-side");
    });
    this.records = new WeakMap();
  }
};
