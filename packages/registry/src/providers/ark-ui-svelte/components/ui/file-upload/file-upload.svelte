<script lang="ts">
  import { FileUpload } from "@ark-ui/svelte/file-upload"
  import type { ComponentProps } from "svelte"
  import {
    countFilenames,
    removalLabel,
    selectUploadFiles,
  } from "@registry/providers/ark-ui-svelte/lib/file-selection"

  type Root = ComponentProps<typeof FileUpload.Root>

  type Props = Omit<
    Root,
    "accept" | "acceptedFiles" | "defaultAcceptedFiles" | "maxFileSize" | "name"
  > & {
    accept?: string
    defaultValue?: readonly File[]
    label?: string
    maxSize?: number
    multiple?: boolean
    value?: readonly File[]
    onValueChange?: (files: File[]) => void
  }

  let {
    children,
    asChild,
    value,
    defaultValue = [],
    accept = "",
    multiple = false,
    maxFiles,
    maxSize,
    label = "Upload files",
    onValueChange,
    onFileChange,
    oninputcapture,
    ondropcapture,
    ref = $bindable(null),
    ...props
  }: Props = $props()

  let fileInput = $state<Element | null>(null)

  let selected = $state<readonly File[]>()

  let error = $state("")

  const files = $derived(value ?? selected ?? defaultValue)

  const fileLimit = $derived(
    multiple
      ? maxFiles && Number.isInteger(maxFiles) && maxFiles > 0
        ? maxFiles
        : Number.MAX_SAFE_INTEGER
      : 1,
  )

  function change(details: Parameters<NonNullable<Root["onFileChange"]>>[0]) {
    selected = details.acceptedFiles
    onFileChange?.(details)
    onValueChange?.(details.acceptedFiles)
  }

  function validate(event: Event, incoming: FileList) {
    if (event.defaultPrevented || props.disabled || props.readOnly) return
    error = selectUploadFiles(files, Array.from(incoming), {
      accept,
      multiple,
      maxFiles,
      maxSize,
    }).error

    if (error) {
      event.preventDefault()
      event.stopImmediatePropagation()
    }
  }
</script>

<FileUpload.Root
  {...props}
  bind:ref
  {asChild}
  data-slot="file-upload"
  {accept}
  acceptedFiles={value && [...value]}
  defaultAcceptedFiles={[...defaultValue]}
  maxFiles={fileLimit}
  maxFileSize={maxSize}
  onFileChange={change}
  oninputcapture={(event) => {
    oninputcapture?.(event)
    if (
      event.target === fileInput &&
      fileInput instanceof HTMLInputElement &&
      fileInput.files
    )
      validate(event, fileInput.files)
  }}
  ondropcapture={(event) => {
    ondropcapture?.(event)
    if (event.dataTransfer && props.allowDrop !== false)
      validate(event, event.dataTransfer.files)
  }}
>
  {#if !asChild}
    <FileUpload.Dropzone data-slot="file-upload-dropzone" disableClick>
      <FileUpload.Label>{label}</FileUpload.Label>
      {@render children?.()}
      <FileUpload.Trigger data-slot="file-upload-trigger">
        Choose {multiple ? "files" : "file"}
      </FileUpload.Trigger>
    </FileUpload.Dropzone>
    <FileUpload.HiddenInput bind:ref={fileInput} />
    <FileUpload.Context>
      {#snippet render(api)}
        <FileUpload.ItemGroup data-slot="file-upload-list">
          {@const counts = countFilenames(api().acceptedFiles)}
          {#each api().acceptedFiles as file, index (file)}
            <FileUpload.Item {file} data-slot="file-upload-item">
              <FileUpload.ItemName />
              <FileUpload.ItemDeleteTrigger
                aria-label={removalLabel(file, index, counts)}
              >
                ×
              </FileUpload.ItemDeleteTrigger>
            </FileUpload.Item>
          {/each}
        </FileUpload.ItemGroup>
        {#if error || api().rejectedFiles.length > 0}<p
            data-slot="file-upload-error"
            role="status"
          >
            {error || "Some files could not be selected."}
          </p>{/if}
      {/snippet}
    </FileUpload.Context>
  {/if}
</FileUpload.Root>
