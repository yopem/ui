import type { ComponentProps } from "svelte"

import type FileUpload from "./file-upload.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as FileUpload } from "./file-upload.svelte"

type FileUploadProps = ComponentProps<typeof FileUpload>

export type { FileUploadProps }
