// @ts-ignore
import lineWidthScript from "./scripts/linewidth.inline"
import styles from "./styles/linewidth.scss"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const LineWidth: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <div class={classNames(displayClass, "linewidth")}>
      <button
        type="button"
        class="linewidth-btn"
        aria-label="调整行宽"
        aria-expanded="false"
        title="调整行宽"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12H3" />
          <path d="m17 8 4 4-4 4" />
          <path d="m7 8-4 4 4 4" />
        </svg>
      </button>
      <div class="linewidth-popover" role="dialog" aria-label="行宽设置">
        <div class="linewidth-header">
          <span class="linewidth-label">阅读行宽</span>
          <span class="linewidth-value">1200px</span>
        </div>
        <div class="linewidth-presets">
          <button type="button" data-width="800">
            窄
          </button>
          <button type="button" data-width="1000">
            适中
          </button>
          <button type="button" data-width="1200">
            标准
          </button>
          <button type="button" data-width="full">
            全宽
          </button>
        </div>
        <input
          type="range"
          class="linewidth-slider"
          min="680"
          max="1600"
          step="20"
          value="1200"
          aria-label="自定义行宽（像素）"
        />
      </div>
    </div>
  )
}

LineWidth.beforeDOMLoaded = lineWidthScript
LineWidth.css = styles

export default (() => LineWidth) satisfies QuartzComponentConstructor
