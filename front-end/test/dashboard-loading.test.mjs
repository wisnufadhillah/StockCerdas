import test from "node:test";
import assert from "node:assert/strict";

import { shouldDeferUserAdminDataLoad } from "../app/src/dashboard/dashboard-loading.ts";

test("defers user admin data load until stores finish loading", () => {
  assert.equal(
    shouldDeferUserAdminDataLoad({
      tenantId: 1,
      storesLoaded: false,
      activeStoreId: 10,
      stores: [],
    }),
    true,
  );
});

test("defers user admin data load while active store is not validated", () => {
  assert.equal(
    shouldDeferUserAdminDataLoad({
      tenantId: 1,
      storesLoaded: true,
      activeStoreId: 99,
      stores: [{ id: 10 }],
    }),
    true,
  );
});

test("allows user admin data load after stores are loaded and active store is valid", () => {
  assert.equal(
    shouldDeferUserAdminDataLoad({
      tenantId: 1,
      storesLoaded: true,
      activeStoreId: 10,
      stores: [{ id: 10 }],
    }),
    false,
  );
});
