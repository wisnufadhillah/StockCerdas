type StoreLike = {
  id: number;
};

export function shouldDeferUserAdminDataLoad({
  tenantId,
  storesLoaded,
  activeStoreId,
  stores,
}: {
  tenantId: number | null;
  storesLoaded: boolean;
  activeStoreId: number | null;
  stores: StoreLike[];
}) {
  if (!tenantId) return true;
  if (!storesLoaded) return true;
  if (activeStoreId && !stores.some((store) => store.id === activeStoreId)) return true;

  return false;
}
