<script lang="ts">
  import { clsx } from "clsx"
  import type { PricingAction } from "./pricing-shared"
  import "./pricing-shared.css"
  import { styles } from "./pricing-shared"

  let {
    action,
    primary = false,
  }: {
    action: PricingAction
    primary?: boolean
  } = $props()
</script>

<a
  data-block-hover="control"
  href={action.href}
  class={clsx(styles.link, primary && styles.primary)}
>
  {action.label}
</a>
