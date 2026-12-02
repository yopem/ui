function fileIdentity(file: File) {
  return JSON.stringify([file.name, file.size, file.lastModified, file.type])
}

export function countFilenames(files: readonly File[]) {
  const counts = new Map<string, number>()

  for (const file of files)
    counts.set(file.name, (counts.get(file.name) ?? 0) + 1)

  return counts
}

export function removalLabel(
  file: File,
  index: number,
  counts: Map<string, number>,
) {
  const position =
    (counts.get(file.name) ?? 0) > 1 ? ` (file ${index + 1})` : ""

  return `Remove ${file.name}${position}`
}

function acceptsFile(file: File, accept: string) {
  const specifiers = accept
    .toLowerCase()
    .split(",")
    .map((specifier) => specifier.trim())
    .filter(Boolean)

  return (
    specifiers.length === 0 ||
    specifiers.some((specifier) => {
      if (specifier.startsWith("."))
        return file.name.toLowerCase().endsWith(specifier)

      if (specifier.endsWith("/*"))
        return file.type.toLowerCase().startsWith(specifier.slice(0, -1))

      return file.type.toLowerCase() === specifier
    })
  )
}

export function selectUploadFiles(
  files: readonly File[],
  incoming: File[],
  {
    accept,
    multiple,
    maxFiles,
    maxSize,
  }: { accept: string; multiple: boolean; maxFiles?: number; maxSize?: number },
) {
  const fileLimit = multiple
    ? maxFiles !== undefined && Number.isInteger(maxFiles) && maxFiles > 0
      ? maxFiles
      : Infinity
    : 1

  const nextFiles = multiple ? [...files] : []
  const identities = new Set(nextFiles.map(fileIdentity))

  for (const file of incoming) {
    if (!acceptsFile(file, accept)) {
      return { error: `${file.name}: file type is not allowed.`, files: [] }
    }

    if (
      maxSize !== undefined &&
      Number.isFinite(maxSize) &&
      maxSize >= 0 &&
      file.size > maxSize
    ) {
      return {
        error: `${file.name}: file exceeds the ${maxSize} byte limit.`,
        files: [],
      }
    }

    const identity = fileIdentity(file)

    if (!identities.has(identity)) {
      identities.add(identity)
      nextFiles.push(file)
    }
  }

  if (nextFiles.length > fileLimit) {
    return {
      error: `Select no more than ${fileLimit} ${fileLimit === 1 ? "file" : "files"}.`,
      files: [],
    }
  }

  return { error: "", files: nextFiles }
}
