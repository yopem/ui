<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Field, FieldLabel } from "@registry/providers/ark-ui-svelte/components/ui/field/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"

  type AuthFormProps = {
    onSubmit?: (data: FormData) => void
  } & (
    | { mode: "login"; resetHref: string }
    | { mode: "signup"; showName?: boolean }
  )
</script>

<script lang="ts">
  let props: AuthFormProps = $props()

  const handleSubmit = (
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) => {
    event.preventDefault()
    props.onSubmit?.(new FormData(event.currentTarget))
  }

  const signup = $derived(props.mode === "signup")
</script>

<Form onsubmit={handleSubmit}>
  <Stack>
    {#if props.mode === "signup" && props.showName !== false}<Field>
        <FieldLabel>Full name</FieldLabel><Input
          name="name"
          type="text"
          autocomplete="name"
          required
        />
      </Field>{/if}<Field>
      <FieldLabel>Email</FieldLabel><Input
        name="email"
        type="email"
        autocomplete="email"
        required
      />
    </Field><Field>
      <FieldLabel>Password</FieldLabel><Input
        name="password"
        type="password"
        autocomplete={signup ? "new-password" : "current-password"}
        required
        minlength={signup ? 8 : undefined}
      />
    </Field>{#if props.mode === "signup"}<Field>
        <FieldLabel>Confirm password</FieldLabel><Input
          name="confirmPassword"
          type="password"
          autocomplete="new-password"
          required
          minlength={8}
        />
      </Field>{:else}<a data-block-hover="link" href={props.resetHref}>
        Forgot your password?
      </a>{/if}<Button data-block-hover="control" type="submit">
      {#if props.mode === "signup"}{"Create account"}{:else}{"Login"}{/if}
    </Button>
  </Stack>
</Form>
