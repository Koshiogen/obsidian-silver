/**
 * @name Obsidian Silver Server Motion
 * @author Koshiogen
 * @version 1.0.1
 * @description Keeps the selected server rim moving and makes the outer frame and nested server icon enter together from the pointer side.
 */

module.exports = class ObsidianSilverServerMotion {
  getName() { return "Obsidian Silver Server Motion"; }
  getAuthor() { return "Koshiogen"; }
  getVersion() { return "1.0.1"; }
  getDescription() {
    return "Coordinates the outer 48x48 server frame and its nested 40x40 icon so they move as one unit.";
  }

  constructor() {
    this.records = new WeakMap();
    this.navObserver = null;
    this.parentObserver = null;
    this.bootstrapObserver = null;
    this.guildNav = null;
    this.scanQueued = false;
    this.handleClick = this.handleClick.bind(this);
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

      // Only the outer 48x48 SVG is translated. The 40x40 icon is its child,
      // so both parts appear together without accumulating two transforms.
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

  findGuildNav() {
    return document.querySelector('[data-list-id="guildsnav"]');
  }

  bindGuildNav() {
    const nav = this.findGuildNav();
    if (!nav || nav === this.guildNav) return;

    this.navObserver?.disconnect();
    this.parentObserver?.disconnect();
    this.guildNav = nav;

    // Watch only the server rail, never the whole Discord message tree.
    this.navObserver = new MutationObserver(() => this.scheduleScan());
    this.navObserver.observe(nav, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-selected", "aria-current", "data-selected"]
    });

    // Detect replacement of the guild-nav root with a small direct-child observer.
    const parent = nav.parentElement;
    if (parent) {
      this.parentObserver = new MutationObserver(() => {
        if (this.findGuildNav() !== this.guildNav) {
          this.bindGuildNav();
          this.scheduleScan();
        }
      });
      this.parentObserver.observe(parent, { childList: true });
    }

    this.bootstrapObserver?.disconnect();
    this.bootstrapObserver = null;
  }

  scan() {
    if (!document.body) return;
    this.bindGuildNav();

    const scope = this.guildNav || document;
    scope.querySelectorAll(this.itemSelector).forEach(item => {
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

    const scope = this.guildNav || document;
    scope.querySelectorAll('svg[data-obsidian-server-outer="true"][data-obsidian-selected="true"]')
      .forEach(svg => {
        if (svg !== selectedOuter) svg.removeAttribute("data-obsidian-selected");
      });

    selectedOuter.setAttribute("data-obsidian-server-outer", "true");
    selectedOuter.setAttribute("data-obsidian-selected", "true");
  }

  syncSelected() {
    if (!document.body) return;
    const scope = this.guildNav || document;
    const selectedItems = Array.from(scope.querySelectorAll(this.itemSelector))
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

  start() {
    this.scan();
    document.addEventListener("click", this.handleClick, true);

    // Temporary startup-only observer: disconnects as soon as guildsnav exists.
    if (!this.guildNav && document.body) {
      this.bootstrapObserver = new MutationObserver(() => {
        if (this.findGuildNav()) {
          this.bindGuildNav();
          this.scheduleScan();
        }
      });
      this.bootstrapObserver.observe(document.body, { childList: true, subtree: true });
    }
  }

  stop() {
    document.removeEventListener("click", this.handleClick, true);
    this.navObserver?.disconnect();
    this.parentObserver?.disconnect();
    this.bootstrapObserver?.disconnect();
    this.navObserver = null;
    this.parentObserver = null;
    this.bootstrapObserver = null;
    this.guildNav = null;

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
