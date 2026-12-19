import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: "/",
  title: "LDL Ultimate Documentation",
  description:
    "Documentation for LDL Ultimate: Android system settings editor and performance tuning suite with a built-in wireless ADB shell and root support.",
  head: [["link", { rel: "icon", href: "/icon.webp" }]],
  themeConfig: {
    nav: [
      { text: "Home", link: "/" },
      { text: "Guide", link: "/guide/introduction" },
      { text: "Architecture", link: "/architecture/overview" },
      { text: "Whitepaper", link: "/whitepaper/whitepaper" },
      {
        text: "More",
        items: [
          { text: "Reference", link: "/reference/glossary" },
          { text: "Contributing", link: "/contributing" },
          { text: "简体中文", link: "/zh/guide/introduction" },
          { text: "GitHub", link: "https://github.com/LoveDoLove" },
        ],
      },
    ],

    sidebar: {
      "/guide/": [
        {
          text: "Getting started",
          items: [
            { text: "Introduction", link: "/guide/introduction" },
            { text: "Installation", link: "/guide/installation" },
            { text: "Privilege tiers", link: "/guide/privilege-tiers" },
            { text: "Activation", link: "/guide/activation" },
          ],
        },
        {
          text: "Features",
          items: [
            { text: "RAM Cleaner", link: "/guide/features/ram-cleaner" },
            { text: "FPS Control", link: "/guide/features/fps-control" },
            { text: "Render Engine", link: "/guide/features/render-engine" },
            { text: "Virtual RAM", link: "/guide/features/virtual-ram" },
            { text: "Editor Pro", link: "/guide/features/editor-pro" },
            { text: "Touch Sensitivity", link: "/guide/features/touch-sensitivity" },
            { text: "Hidden Network", link: "/guide/features/hidden-network" },
            { text: "Shell Terminal", link: "/guide/features/shell-terminal" },
            { text: "Device Details", link: "/guide/features/device-details" },
            { text: "Apps", link: "/guide/features/apps" },
            { text: "Modules", link: "/guide/features/modules" },
            { text: "Settings", link: "/guide/settings" },
          ],
        },
      ],
      "/architecture/": [
        {
          text: "Architecture",
          items: [
            { text: "Overview", link: "/architecture/overview" },
            { text: "Privilege model", link: "/architecture/privilege-model" },
            { text: "Shell execution", link: "/architecture/shell-execution" },
            { text: "Wireless ADB", link: "/architecture/wireless-adb" },
            { text: "Server and watchdog", link: "/architecture/server-and-watchdog" },
            { text: "Module system", link: "/architecture/module-system" },
            { text: "Security model", link: "/architecture/security-model" },
            { text: "UI design system", link: "/architecture/ui-design" },
          ],
        },
      ],
      "/whitepaper/": [
        {
          text: "Whitepaper",
          items: [
            { text: "English", link: "/whitepaper/whitepaper" },
            { text: "简体中文", link: "/whitepaper/whitepaper.zh" },
          ],
        },
      ],
      "/reference/": [
        {
          text: "Reference",
          items: [
            { text: "Glossary", link: "/reference/glossary" },
            { text: "Exit codes and constants", link: "/reference/constants" },
            { text: "AIDL interfaces", link: "/reference/aidl" },
          ],
        },
      ],
      "/zh/": [
        {
          text: "简体中文",
          items: [
            { text: "简介", link: "/zh/guide/introduction" },
            { text: "白皮书", link: "/zh/whitepaper/whitepaper" },
          ],
        },
      ],
      "/": [
        {
          text: "Getting started",
          items: [
            { text: "Introduction", link: "/guide/introduction" },
            { text: "Installation", link: "/guide/installation" },
            { text: "Privilege tiers", link: "/guide/privilege-tiers" },
            { text: "Activation", link: "/guide/activation" },
          ],
        },
        {
          text: "Architecture",
          items: [
            { text: "Overview", link: "/architecture/overview" },
            { text: "Security model", link: "/architecture/security-model" },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/LoveDoLove" },
      { icon: "youtube", link: "https://www.youtube.com/@lovedolove" },
    ],

    footer: {
      message: "Released under the MIT License for the documentation site.",
      copyright: "LDL Ultimate by LoveDoLove",
    },

    search: {
      provider: "local",
    },
  },
});
