<script lang="ts">
  import { clsx } from "clsx"
  import { Menu as MenuIcon, X as XIcon } from "@lucide/svelte"
  import { getHeaderDisclosure } from "./header-disclosure"
  import { styles } from "./header-navigation"
  import "./header-navigation.css"

  const disclosure = getHeaderDisclosure()
</script>

<button
  data-block-hover="control"
  bind:this={() => null, disclosure.setTrigger}
  type="button"
  aria-expanded={disclosure.open}
  aria-controls={disclosure.id}
  onclick={disclosure.toggle}
  onkeydown={disclosure.handleKeyDown}
  class={clsx(styles.control, styles.toggle)}
>
  {#if disclosure.open}<XIcon aria-hidden="true" size={16} />{:else}<MenuIcon
      aria-hidden="true"
      size={16}
    />{/if}Menu
</button>
