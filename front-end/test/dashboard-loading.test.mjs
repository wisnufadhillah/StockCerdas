import test from "node:test";
import assert from "node:assert/strict";

import { canLoadUserAdminData, getUserAdminDataLoadKey, shouldDeferUserAdminDataLoad } from "../app/src/dashboard/dashboard-loading.ts";

test("allows initial data load with a saved active store before stores finish loading", () => {
  assert.equal(
    canLoadUserAdminData({
      tenantId: 1,
      storesLoaded: false,
      activeStoreId: 10,
      stores: [],
    }),
    true,
  );
});

test("does not allow initial data load without tenant", () => {
  assert.equal(
    canLoadUserAdminData({
      tenantId: null,
      storesLoaded: false,
      activeStoreId: 10,
      stores: [],
    }),
    false,
  );
});

test("builds stable data load key from tenant and active store", () => {
  assert.equal(getUserAdminDataLoadKey({ tenantId: 1, activeStoreId: 10 }), "tenant:1|store:10");
});

test("builds stable data load key when no active store exists", () => {
  assert.equal(getUserAdminDataLoadKey({ tenantId: 1, activeStoreId: null }), "tenant:1|store:all");
});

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
