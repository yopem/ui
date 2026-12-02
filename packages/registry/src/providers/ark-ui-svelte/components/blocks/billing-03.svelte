<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Wrap } from "@registry/providers/ark-ui-svelte/components/ui/wrap/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { CreditCard as CreditCardIcon } from "@lucide/svelte"

  const cards = [
    { name: "Visa", lastFour: "4242", expires: "08/28" },
    { name: "Mastercard", lastFour: "5556", expires: "04/29" },
  ]

  const styles = {
    layout: "yp-block-billing-03-layout",
    row: "yp-block-billing-03-row",
    name: "yp-block-billing-03-name",
    detail: "yp-block-billing-03-detail",
  }
</script>

<script lang="ts">
  let defaultCard = $state(cards[0])

  const selectCard = (
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) => {
    const card = cards.find(
      ({ lastFour }) => lastFour === event.currentTarget.value,
    )

    if (card) setDefaultCard(card)
  }

  function setDefaultCard(value: typeof defaultCard) {
    defaultCard = value
  }
</script>

<Stack class={styles.layout}>
  <Heading>Payment methods</Heading><Text>
    Choose a default from these sample cards. No payment data is collected.
  </Text>{#each cards as card (card.lastFour)}
    {@const label = `${card.name} ending in ${card.lastFour}`}
    {@const current = defaultCard === card}<Card>
      <CardPanel>
        <Wrap class={styles.row}>
          <Wrap>
            <CreditCardIcon size={20} aria-hidden="true" /><Text
              class={styles.name}
            >
              {label}
            </Text>
          </Wrap><Text class={styles.detail}>
            Expires {card.expires}
          </Text><Button
            data-block-hover="control"
            variant="outline"
            size="sm"
            aria-pressed={current}
            aria-label={current
              ? `Default card: ${label}`
              : `Set as default: ${label}`}
            value={card.lastFour}
            onclick={selectCard}
          >
            {#if current}{"Default card"}{:else}{"Set as default"}{/if}
          </Button>
        </Wrap>
      </CardPanel>
    </Card>
  {/each}<output>
    Demo default: {defaultCard.name} ending in {defaultCard.lastFour}.
  </output>
</Stack>

<style>
  :global(.yp-block-billing-03-layout) {
    margin-inline: auto;
    max-inline-size: 40rem;
  }

  :global(.yp-block-billing-03-row) {
    justify-content: space-between;
  }

  :global(.yp-block-billing-03-name) {
    font-weight: 600;
  }

  :global(.yp-block-billing-03-detail) {
    color: var(--muted-foreground);
  }
</style>
