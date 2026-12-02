<script lang="ts">
  import { ToastProvider, toastManager } from "@registry/providers/ark-ui-svelte/components/ui/toast"
</script>

<ToastProvider />
<button onclick={() => toastManager.create({ title: "Changes saved", type: "success" })}>Save changes</button>
