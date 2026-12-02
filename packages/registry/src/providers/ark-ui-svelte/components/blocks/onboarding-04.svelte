<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { HStack } from "@registry/providers/ark-ui-svelte/components/ui/hstack/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Radio, RadioGroup } from "@registry/providers/ark-ui-svelte/components/ui/radio-group/index"

  const roles = [
    {
      value: "owner",
      label: "Owner",
      detail: "Manage workspace settings and members.",
    },
    {
      value: "member",
      label: "Member",
      detail: "Create and edit work with your team.",
    },
    {
      value: "guest",
      label: "Guest",
      detail: "Review work that others share with you.",
    },
  ] as const

  type Role = (typeof roles)[number]["value"]

  const styles = {
    page: "yp-block-onboarding-04-page",
    intro: "yp-block-onboarding-04-intro",
    options: "yp-block-onboarding-04-options",
    option: "yp-block-onboarding-04-option",
    label: "yp-block-onboarding-04-label",
    name: "yp-block-onboarding-04-name",
    detail: "yp-block-onboarding-04-detail",
    actions: "yp-block-onboarding-04-actions",
  }
</script>

<script lang="ts">
  let {
    initialRole = "member",
    onSubmit,
  }: {
    initialRole?: Role
    onSubmit?: (data: FormData) => void
  } = $props()

  const headingId = $props.id()

  const handleSubmit = (
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  }
</script>

<Stack class={styles.page}>
  <Stack class={styles.intro}>
    <Heading id={headingId}>Choose your role</Heading><Text
      class={styles.detail}
    >
      Select how you plan to use this workspace.
    </Text>
  </Stack><Form onsubmit={handleSubmit}>
    <Stack>
      <RadioGroup
        aria-labelledby={headingId}
        name="role"
        defaultValue={initialRole}
        class={styles.options}
      >
        {#each roles as { value, label, detail } (value)}
          <HStack class={styles.option}>
            <Radio aria-label={label} {value} /><Stack class={styles.label}>
              <Text aria-hidden="true" class={styles.name}>{label}</Text><Text
                class={styles.detail}
              >
                {detail}
              </Text>
            </Stack>
          </HStack>
        {/each}
      </RadioGroup><Grid class={styles.actions}>
        <Button data-block-hover="control" type="submit">Continue</Button>
      </Grid>
    </Stack>
  </Form>
</Stack>

<style>
  :global(.yp-block-onboarding-04-page) {
    max-inline-size: 46rem;
    margin-inline: auto;
  }

  :global(.yp-block-onboarding-04-intro) {
    text-align: center;
    gap: var(--spacing);
  }

  :global(.yp-block-onboarding-04-options) {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
    gap: calc(var(--spacing) * 3);
  }

  :global(.yp-block-onboarding-04-option) {
    align-items: start;
    background-color: var(--card);
    border-color: var(--border);
    border-radius: var(--radius);
    border-style: solid;
    border-width: 1px;
    padding: calc(var(--spacing) * 4);
  }

  :global(.yp-block-onboarding-04-option):focus-within {
    border-color: var(--ring);
  }

  :global(.yp-block-onboarding-04-label) {
    gap: var(--spacing);
  }

  :global(.yp-block-onboarding-04-name) {
    font-weight: 600;
  }

  :global(.yp-block-onboarding-04-detail) {
    color: var(--muted-foreground);
    font-size: 0.875rem;
  }

  :global(.yp-block-onboarding-04-actions) {
    justify-items: center;
  }
</style>
