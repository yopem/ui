<script lang="ts">
  let { value }: { value: string } = $props()
</script>

<time datetime={value}>
  {new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })}
</time>
