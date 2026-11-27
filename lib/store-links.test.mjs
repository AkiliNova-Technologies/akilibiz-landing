import assert from "node:assert/strict";
import test from "node:test";

import { snapNameFromUrl, storeLinks } from "./store-links.js";

test("official store listings are used", () => {
  const links = storeLinks({
    NEXT_PUBLIC_MICROSOFT_STORE_URL: "https://apps.microsoft.com/detail/9NBLGGH4NNS1",
    NEXT_PUBLIC_SNAP_STORE_URL: "https://snapcraft.io/akilibiz",
  });
  assert.equal(links.windows, "https://apps.microsoft.com/detail/9NBLGGH4NNS1");
  assert.equal(links.linux, "https://snapcraft.io/akilibiz");
  assert.equal(links.snapName, "akilibiz");
});

test("missing listings show as coming soon", () => {
  assert.deepEqual(storeLinks({}), { windows: null, linux: null, snapName: null });
});

test("non-store or insecure links are never used", () => {
  const links = storeLinks({
    NEXT_PUBLIC_MICROSOFT_STORE_URL: "https://github.com/acme/akilibiz/releases/latest",
    NEXT_PUBLIC_SNAP_STORE_URL: "http://snapcraft.io/akilibiz",
  });
  assert.equal(links.windows, null);
  assert.equal(links.linux, null);
});

test("snap names follow Snap Store naming", () => {
  assert.equal(snapNameFromUrl("https://snapcraft.io/akilibiz-desktop"), "akilibiz-desktop");
  assert.equal(snapNameFromUrl("https://snapcraft.io/"), null);
});
