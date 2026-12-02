<script lang="ts">
  import { clsx } from "clsx"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"
  import { Label } from "@registry/providers/ark-ui-svelte/components/ui/label/index"
  import DirectoryStatus from "./directory-status.svelte"
  import { directoryStyles, styles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  let {
    label,
    value,
    onChange,
    count,
  }: {
    label: string
    value: string
    onChange: (value: string) => void
    count: number
  } = $props()

  const id = $props.id()

  const handleChange = (event: Event & { currentTarget: HTMLInputElement }) =>
    onChange(event.currentTarget.value)
</script>

<Stack class={clsx(directoryStyles.tight, styles.search)}>
  <Label for={id}>{label}</Label><Input
    {id}
    type="search"
    {value}
    oninput={handleChange}
  /><DirectoryStatus>
    {#if count === 0}{"No matches."}{:else}{`${count} ${count === 1 ? "result" : "results"}.`}{/if}
  </DirectoryStatus>
</Stack>
