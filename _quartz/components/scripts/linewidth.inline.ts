const STORAGE_KEY = "pn-line-width-v2"
const DEFAULT_WIDTH = "1200"

const applyLineWidth = (raw: string) => {
  const root = document.documentElement
  if (raw === "full") {
    root.setAttribute("data-line-width-mode", "full")
    root.style.setProperty("--pn-page-width", "100%")
  } else {
    const px = Math.min(1600, Math.max(680, Number(raw) || Number(DEFAULT_WIDTH)))
    root.removeAttribute("data-line-width-mode")
    root.style.setProperty("--pn-page-width", `${px}px`)
  }
}

// Apply immediately before paint to prevent layout jump
const savedWidth = localStorage.getItem(STORAGE_KEY) ?? DEFAULT_WIDTH
applyLineWidth(savedWidth)

document.addEventListener("nav", () => {
  let current = localStorage.getItem(STORAGE_KEY) ?? DEFAULT_WIDTH
  applyLineWidth(current)

  const containers = Array.from(document.getElementsByClassName("linewidth"))

  const syncAll = (value: string) => {
    current = value
    localStorage.setItem(STORAGE_KEY, value)
    applyLineWidth(value)

    for (const container of containers) {
      const valueEl = container.querySelector<HTMLElement>(".linewidth-value")
      const slider = container.querySelector<HTMLInputElement>(".linewidth-slider")
      const presets = container.querySelectorAll<HTMLButtonElement>(".linewidth-presets button")

      if (valueEl) {
        valueEl.textContent = value === "full" ? "全宽" : `${value}px`
      }
      if (slider && value !== "full") {
        slider.value = value
      }
      presets.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.width === value)
      })
    }
  }

  syncAll(current)

  const closeAll = () => {
    for (const container of containers) {
      container.classList.remove("open")
      const btn = container.querySelector<HTMLButtonElement>(".linewidth-btn")
      if (btn) btn.setAttribute("aria-expanded", "false")
    }
  }

  const onDocClick = (e: MouseEvent) => {
    const target = e.target as Node | null
    if (!target) return
    const inside = containers.some((c) => c.contains(target))
    if (!inside) closeAll()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") closeAll()
  }

  document.addEventListener("click", onDocClick)
  document.addEventListener("keydown", onKeyDown)
  window.addCleanup(() => {
    document.removeEventListener("click", onDocClick)
    document.removeEventListener("keydown", onKeyDown)
  })

  for (const container of containers) {
    const btn = container.querySelector<HTMLButtonElement>(".linewidth-btn")
    const slider = container.querySelector<HTMLInputElement>(".linewidth-slider")
    const presets = container.querySelectorAll<HTMLButtonElement>(".linewidth-presets button")

    const onToggle = (e: MouseEvent) => {
      e.stopPropagation()
      const willOpen = !container.classList.contains("open")
      closeAll()
      if (willOpen) {
        container.classList.add("open")
        btn?.setAttribute("aria-expanded", "true")
      }
    }

    btn?.addEventListener("click", onToggle)
    window.addCleanup(() => btn?.removeEventListener("click", onToggle))

    const onSlide = () => {
      if (slider) syncAll(slider.value)
    }
    slider?.addEventListener("input", onSlide)
    window.addCleanup(() => slider?.removeEventListener("input", onSlide))

    presets.forEach((presetBtn) => {
      const onPreset = () => {
        const w = presetBtn.dataset.width
        if (w) syncAll(w)
      }
      presetBtn.addEventListener("click", onPreset)
      window.addCleanup(() => presetBtn.removeEventListener("click", onPreset))
    })
  }
})
