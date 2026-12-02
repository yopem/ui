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
  import { Textarea } from "@registry/providers/ark-ui-svelte/components/ui/textarea/index"

  const styles = {
    card: "yp-block-profile-02-card",
    intro: "yp-block-profile-02-intro",
    detail: "yp-block-profile-02-detail",
    fields: "yp-block-profile-02-fields",
    action: "yp-block-profile-02-action",
  }
</script>

<script lang="ts">
  let {
    name = "Avery Morgan",
    email = "avery@example.com",
    bio = "I design tools that make everyday work easier.",
    onSubmit,
  }: {
    name?: string
    email?: string
    bio?: string
    onSubmit?: (data: FormData) => void
  } = $props()

  const handleSubmit = (
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  }
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Stack class={styles.intro}>
        <Heading>Edit profile</Heading><Text class={styles.detail}>
          Update your name, email, and bio.
        </Text>
      </Stack><Form onsubmit={handleSubmit}>
        <Stack>
          <Grid class={styles.fields}>
            <Field>
              <FieldLabel>Full name</FieldLabel><Input
                name="name"
                defaultValue={name}
                autocomplete="name"
                required
              />
            </Field><Field>
              <FieldLabel>Email</FieldLabel><Input
                name="email"
                type="email"
                defaultValue={email}
                autocomplete="email"
                required
              />
            </Field>
          </Grid><Field>
            <FieldLabel>Bio</FieldLabel><Textarea
              name="bio"
              defaultValue={bio}
              rows={4}
            />
          </Field><Button
            data-block-hover="control"
            type="submit"
            class={styles.action}
          >
            Save changes
          </Button>
        </Stack>
      </Form>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-profile-02-card) {
    max-inline-size: 40rem;
    margin-inline: auto;
  }

  :global(.yp-block-profile-02-intro) {
    gap: var(--spacing);
  }

  :global(.yp-block-profile-02-detail) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-profile-02-fields) {
    gap: calc(var(--spacing) * 4);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  }

  :global(.yp-block-profile-02-action) {
    align-self: start;
  }
</style>
