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

export function canLoadUserAdminData({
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
  if (!tenantId) return false;
  if (!storesLoaded) return Boolean(activeStoreId);
  if (activeStoreId && !stores.some((store) => store.id === activeStoreId)) return false;

  return true;
}

export function getUserAdminDataLoadKey({ tenantId, activeStoreId }: { tenantId: number | null; activeStoreId: number | null }) {
  return `tenant:${tenantId}|store:${activeStoreId || "all"}`;
}
