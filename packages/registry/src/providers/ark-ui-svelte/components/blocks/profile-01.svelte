<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import {
    Avatar,
    AvatarFallback,
    AvatarImage,
  } from "@registry/providers/ark-ui-svelte/components/ui/avatar/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"

  const styles = {
    card: "yp-block-profile-01-card",
    identity: "yp-block-profile-01-identity",
    avatar: "yp-block-profile-01-avatar",
    detail: "yp-block-profile-01-detail",
  }
</script>

<script lang="ts">
  let {
    name = "Avery Morgan",
    role = "Product designer",
    initials = "AM",
    avatarSrc,
    bio = "I design tools that make everyday work easier.",
    onEdit,
  }: {
    name?: string
    role?: string
    initials?: string
    avatarSrc?: string
    bio?: string
    onEdit?: () => void
  } = $props()
</script>

<Card class={styles.card}>
  <CardPanel>
    <Stack class={styles.identity}>
      <Avatar aria-hidden="true" class={styles.avatar}>
        {#if avatarSrc}<AvatarImage
            src={avatarSrc}
            alt=""
          />{/if}<AvatarFallback>{initials}</AvatarFallback>
      </Avatar><Heading>{name}</Heading><Text class={styles.detail}>
        {role}
      </Text><Text>{bio}</Text>{#if onEdit}<Button
          data-block-hover="control"
          type="button"
          variant="outline"
          onclick={onEdit}
        >
          Edit profile
        </Button>{/if}
    </Stack>
  </CardPanel>
</Card>

<style>
  :global(.yp-block-profile-01-card) {
    max-inline-size: 26rem;
    margin-inline: auto;
    overflow-wrap: anywhere;
  }

  :global(.yp-block-profile-01-identity) {
    align-items: center;
    gap: calc(var(--spacing) * 2);
    padding-block: calc(var(--spacing) * 4);
    text-align: center;
  }

  :global(.yp-block-profile-01-avatar) {
    block-size: 5rem;
    inline-size: 5rem;
    font-size: 1.5rem;
  }

  :global(.yp-block-profile-01-detail) {
    color: var(--muted-foreground);
  }
</style>
