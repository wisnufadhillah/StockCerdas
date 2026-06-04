export function getDeleteDialogContent(viewLabel: string) {
  return {
    title: `Hapus data ${viewLabel}?`,
    description: "Data yang sudah dihapus tidak dapat dikembalikan.",
    cancelLabel: "Batal",
    confirmLabel: "Ya, Hapus",
  };
}
