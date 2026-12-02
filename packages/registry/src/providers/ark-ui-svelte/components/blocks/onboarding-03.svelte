<script module lang="ts">
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Field, FieldLabel } from "@registry/providers/ark-ui-svelte/components/ui/field/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"
  import { Building2 as Building2Icon } from "@lucide/svelte"

  const styles = {
    page: "yp-block-onboarding-03-page",
    icon: "yp-block-onboarding-03-icon",
    detail: "yp-block-onboarding-03-detail",
  }
</script>

<script lang="ts">
  let {
    workspaceName = "",
    website = "",
    onSubmit,
  }: {
    workspaceName?: string
    website?: string
    onSubmit?: (data: FormData) => void
  } = $props()

  const handleSubmit = (
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  }
</script>

<Grid class={styles.page}>
  <Stack>
    <Building2Icon aria-hidden="true" size={32} class={styles.icon} /><Heading>
      Set up your workspace
    </Heading><Text class={styles.detail}>
      Use a name your team will recognize.
    </Text>
  </Stack><Card>
    <CardPanel>
      <Form onsubmit={handleSubmit}>
        <Stack>
          <Field>
            <FieldLabel>Workspace name</FieldLabel><Input
              name="workspaceName"
              defaultValue={workspaceName}
              autocomplete="organization"
              required
            />
          </Field><Field>
            <FieldLabel>Website (optional)</FieldLabel><Input
              name="website"
              type="url"
              defaultValue={website}
              autocomplete="url"
              placeholder="https://example.com"
            />
          </Field><Button data-block-hover="control" type="submit">
            Continue
          </Button>
        </Stack>
      </Form>
    </CardPanel>
  </Card>
</Grid>

<style>
  :global(.yp-block-onboarding-03-page) {
    align-items: center;
    gap: calc(var(--spacing) * 8);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    margin-inline: auto;
    max-inline-size: 52rem;
    padding: clamp(1rem, 4vw, 2rem);
  }

  :global(.yp-block-onboarding-03-icon) {
    color: var(--info-foreground);
  }

  :global(.yp-block-onboarding-03-detail) {
    color: var(--muted-foreground);
  }
</style>
