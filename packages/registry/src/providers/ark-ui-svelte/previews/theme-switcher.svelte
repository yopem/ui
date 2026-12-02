<script lang="ts">
  import { ThemeSwitcher } from "@registry/providers/ark-ui-svelte/components/ui/theme-switcher"
  import { ThemeProvider } from "@registry/providers/ark-ui-svelte/theme/index"
</script>

<ThemeProvider storageKey="yopem-ui-preview-theme">
  <ThemeSwitcher />
</ThemeProvider>
