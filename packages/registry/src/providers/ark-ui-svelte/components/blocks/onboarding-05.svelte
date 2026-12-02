<script module lang="ts">
  import { Center } from "@registry/providers/ark-ui-svelte/components/ui/center/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Field, FieldLabel } from "@registry/providers/ark-ui-svelte/components/ui/field/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"
  import { MailPlus as MailPlusIcon } from "@lucide/svelte"

  const styles = {
    card: "yp-block-onboarding-05-card",
    intro: "yp-block-onboarding-05-intro",
    icon: "yp-block-onboarding-05-icon",
    detail: "yp-block-onboarding-05-detail",
    actions: "yp-block-onboarding-05-actions",
  }
</script>

<script lang="ts">
  let {
    onSubmit,
    onSkip,
  }: {
    onSubmit?: (data: FormData) => void
    onSkip?: () => void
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
        <Center class={styles.icon}>
          <MailPlusIcon aria-hidden="true" size={24} />
        </Center><Heading>Invite a teammate</Heading><Text
          class={styles.detail}
        >
          Send an email invitation to your workspace.
        </Text>
      </Stack><Form onsubmit={handleSubmit}>
        <Stack>
          <Field>
            <FieldLabel>Teammate’s email</FieldLabel><Input
              name="email"
              type="email"
              autocomplete="off"
              placeholder="name@example.com"
              required
            />
          </Field><Wrap class={styles.actions}>
            <Button data-block-hover="control" type="submit">
              Send invitation
            </Button>{#if onSkip}<Button
                data-block-hover="control"
                type="button"
                variant="ghost"
                onclick={onSkip}
              >
                Skip for now
              </Button>{/if}
          </Wrap>
        </Stack>
      </Form>
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-onboarding-05-card) {
    max-inline-size: 32rem;
    margin-inline: auto;
  }

  :global(.yp-block-onboarding-05-intro) {
    align-items: start;
    background-color: var(--muted);
    border-radius: var(--radius);
    padding: calc(var(--spacing) * 5);
  }

  :global(.yp-block-onboarding-05-icon) {
    background-color: var(--secondary);
    block-size: 3rem;
    border-radius: var(--radius-sm);
    color: var(--foreground);
    inline-size: 3rem;
  }

  :global(.yp-block-onboarding-05-detail) {
    color: var(--muted-foreground);
  }

  :global(.yp-block-onboarding-05-actions) {
    justify-content: space-between;
    align-items: center;
  }
</style>
