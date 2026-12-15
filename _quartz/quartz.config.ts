import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration — PaperNotes (Tufte + Claude palette)
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "IntoEverythingSmoothly",
    pageTitleSuffix: " · IntoEverythingSmoothly",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "zh-CN",
    baseUrl: "dizzydinosaurzzx.github.io/IntoEverythingSmoothly",
    ignorePatterns: ["private", "templates", ".obsidian", "_quartz", ".github", "README.md"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Newsreader",
        body: "Noto Serif SC",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#FAF9F5",
          lightgray: "#DEDCD1",
          gray: "#87867F",
          darkgray: "#1F1E1D",
          dark: "#1F1E1D",
          secondary: "#C96442",
          tertiary: "#5E5D59",
          highlight: "rgba(201, 100, 66, 0.12)",
          textHighlight: "rgba(217, 119, 87, 0.20)",
        },
        darkMode: {
          light: "#111112",
          lightgray: "#2A2A2C",
          gray: "#75736F",
          darkgray: "#E6E4DF",
          dark: "#E6E4DF",
          secondary: "#D97757",
          tertiary: "#9E9C97",
          highlight: "rgba(217, 119, 87, 0.14)",
          textHighlight: "rgba(217, 119, 87, 0.24)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "one-light",
          dark: "one-dark-pro",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Commented out to avoid CJK font fetch overhead/errors during build
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config
