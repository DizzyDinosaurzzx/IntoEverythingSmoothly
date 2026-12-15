const LEFT_KEY = "pn-hide-left"
const RIGHT_KEY = "pn-hide-right"

const applySidebarState = () => {
  const root = document.documentElement
  const hideLeft = localStorage.getItem(LEFT_KEY) === "true"
  const hideRight = localStorage.getItem(RIGHT_KEY) === "true"

  if (hideLeft) {
    root.setAttribute("data-hide-left", "true")
  } else {
    root.removeAttribute("data-hide-left")
  }

  if (hideRight) {
    root.setAttribute("data-hide-right", "true")
  } else {
    root.removeAttribute("data-hide-right")
  }
}

// Apply before paint to prevent flicker
applySidebarState()

document.addEventListener("nav", () => {
  applySidebarState()

  const syncButtons = () => {
    const hideLeft = localStorage.getItem(LEFT_KEY) === "true"
    const hideRight = localStorage.getItem(RIGHT_KEY) === "true"

    document.querySelectorAll<HTMLButtonElement>(".sidebar-toggle-left").forEach((btn) => {
      btn.classList.toggle("is-hidden", hideLeft)
      btn.setAttribute("aria-pressed", String(hideLeft))
      btn.title = hideLeft ? "显示左侧栏" : "隐藏左侧栏"
    })

    document.querySelectorAll<HTMLButtonElement>(".sidebar-toggle-right").forEach((btn) => {
      btn.classList.toggle("is-hidden", hideRight)
      btn.setAttribute("aria-pressed", String(hideRight))
      btn.title = hideRight ? "显示右侧栏" : "隐藏右侧栏"
    })
  }

  syncButtons()

  const onToggle = (side: "left" | "right") => {
    const key = side === "left" ? LEFT_KEY : RIGHT_KEY
    const next = localStorage.getItem(key) !== "true"
    localStorage.setItem(key, String(next))
    applySidebarState()
    syncButtons()
  }

  document.querySelectorAll<HTMLButtonElement>(".sidebar-toggle-btn").forEach((btn) => {
    const side = btn.dataset.side === "right" ? "right" : "left"
    const handler = () => onToggle(side)
    btn.addEventListener("click", handler)
    window.addCleanup(() => btn.removeEventListener("click", handler))
  })
})
