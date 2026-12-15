// @ts-ignore
import sidebarToggleScript from "./scripts/sidebartoggle.inline"
import styles from "./styles/sidebartoggle.scss"
import { QuartzComponent, QuartzComponentConstructor } from "./types"

const SidebarToggle: QuartzComponent = () => {
  return (
    <div class="sidebar-toggles desktop-only">
      <button
        type="button"
        class="sidebar-toggle-btn sidebar-toggle-left"
        data-side="left"
        aria-label="切换左侧栏"
        aria-pressed="false"
        title="隐藏/显示左侧栏"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M9 3v18" />
        </svg>
      </button>
      <button
        type="button"
        class="sidebar-toggle-btn sidebar-toggle-right"
        data-side="right"
        aria-label="切换右侧栏"
        aria-pressed="false"
        title="隐藏/显示右侧栏"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" />
          <path d="M15 3v18" />
        </svg>
      </button>
    </div>
  )
}

SidebarToggle.beforeDOMLoaded = sidebarToggleScript
SidebarToggle.css = styles

export default (() => SidebarToggle) satisfies QuartzComponentConstructor
