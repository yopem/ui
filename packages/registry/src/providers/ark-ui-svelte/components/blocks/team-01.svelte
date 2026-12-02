<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Field, FieldLabel } from "@registry/providers/ark-ui-svelte/components/ui/field/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"

  const styles = {
    card: "yp-block-team-01-card",
    action: "yp-block-team-01-action",
  }
</script>

<script lang="ts">
  const inputId = $props.id()

  let email = $state("")

  let previewed = $state(false)

  const changeEmail = (event: Event & { currentTarget: HTMLInputElement }) => {
    setEmail(event.currentTarget.value)
    setPreviewed(false)
  }

  const previewInvitation = (
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) => {
    event.preventDefault()
    setPreviewed(true)
  }

  function setEmail(value: typeof email) {
    email = value
  }

  function setPreviewed(value: typeof previewed) {
    previewed = value
  }
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack>
      <Heading>Invite a teammate</Heading><Text>
        Use an example email address. This form does not send an invitation.
      </Text><Form method="dialog" onsubmit={previewInvitation}>
        <Stack>
          <Field>
            <FieldLabel for={inputId}>Teammate email</FieldLabel><Input
              id={inputId}
              name="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              oninput={changeEmail}
              required
            />
          </Field><Text>Invited role: Member</Text><Button
            data-block-hover="control"
            type="submit"
            class={styles.action}
          >
            Preview invitation
          </Button><output>
            {#if previewed}{`Member invitation for ${email}. No email was sent.`}{/if}
          </output>
        </Stack>
      </Form>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-team-01-card) {
    margin-inline: auto;
    max-inline-size: 34rem;
  }

  :global(.yp-block-team-01-action) {
    align-self: start;
  }
</style>
