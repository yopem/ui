<script lang="ts">
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"

  let {
    termsHref,
    privacyHref,
  }: {
    termsHref: string
    privacyHref: string
  } = $props()
</script>

<Text>
  By continuing, you agree to our{" "}<a
    data-block-hover="link"
    href={termsHref}
  >
    Terms of Service
  </a>{" "}and{" "}<a data-block-hover="link" href={privacyHref}>
    Privacy Policy
  </a>.
</Text>
