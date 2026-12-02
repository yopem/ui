<script module lang="ts">
  import { Checkbox } from "@registry/providers/ark-ui-svelte/components/ui/checkbox/index"

  const checks = [
    {
      id: "owner",
      label: "Assign an owner",
      description:
        "Name the person who will review results and handle failures.",
    },
    {
      id: "access",
      label: "Review access",
      description:
        "List the permissions the integration needs. Remove permissions it does not need.",
    },
    {
      id: "cases",
      label: "Plan a test run",
      description:
        "Write one success case and one failure case for a test environment.",
    },
  ] as const

  type CheckId = (typeof checks)[number]["id"]
</script>

<script lang="ts">
  let {
    checkId,
    labelId,
    checked,
    onChange,
  }: {
    checkId: CheckId
    labelId: string
    checked: boolean
    onChange: (checkId: CheckId, checked: boolean) => void
  } = $props()

  const changeCheck = (
    detail: boolean | { checked: boolean | "indeterminate" },
  ) => {
    onChange(
      checkId,
      detail === true || (detail !== false && detail.checked === true),
    )
  }
</script>

<Checkbox
  data-block-hover="control"
  aria-labelledby={labelId}
  {checked}
  onCheckedChange={changeCheck}
/>
