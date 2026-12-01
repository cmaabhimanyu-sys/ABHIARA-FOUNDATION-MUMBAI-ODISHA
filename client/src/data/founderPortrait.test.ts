import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  APPROVED_FOUNDER_PORTRAIT_URL,
  FOUNDER_PROFILE_ID,
  resolveFounderPortrait,
} from "./founderPortrait";

const page = readFileSync("client/src/pages/OurStory.tsx", "utf8");
const replacement = "https://example.org/new-owner-approved-portrait.webp";

describe("Founder Story portrait", () => {
  it("references the approved existing Blob portrait for founder record 1 only", () => {
    expect(FOUNDER_PROFILE_ID).toBe(1);
    expect(APPROVED_FOUNDER_PORTRAIT_URL).toContain(
      "/abhiara-images/leadership/2026-10-03T17-46-23-757Z-abhimanyu-mallik-maroon-blazer"
    );
    expect(APPROVED_FOUNDER_PORTRAIT_URL).toMatch(
      /^https:\/\/.*\.public\.blob\.vercel-storage\.com\//
    );
  });

  it("uses an owner replacement from the published founder record, not roster order", () => {
    expect(
      resolveFounderPortrait([
        { id: 2, imageUrl: "https://example.org/other-person.webp" },
        { id: 1, imageUrl: replacement, isPublished: true },
      ])
    ).toBe(replacement);
  });

  it("uses the approved fallback only on API failure with no known public data", () => {
    expect(resolveFounderPortrait(undefined)).toBeNull();
    expect(resolveFounderPortrait(undefined, true)).toBe(
      APPROVED_FOUNDER_PORTRAIT_URL
    );
    expect(
      resolveFounderPortrait([{ id: 1, imageUrl: replacement }], true)
    ).toBe(replacement);
  });

  it("does not resurrect an unpublished or removed founder after a successful public response", () => {
    expect(resolveFounderPortrait([])).toBeNull();
    expect(
      resolveFounderPortrait([{ id: 2, imageUrl: replacement }])
    ).toBeNull();
    expect(
      resolveFounderPortrait([
        { id: 1, imageUrl: replacement, isPublished: false },
      ])
    ).toBeNull();
    expect(resolveFounderPortrait([], true)).toBeNull();
  });

  it("respects the owner clearing the founder's photo, including cached results on later failure", () => {
    for (const imageUrl of [null, undefined, "", "  "]) {
      expect(resolveFounderPortrait([{ id: 1, imageUrl }])).toBeNull();
      expect(resolveFounderPortrait([{ id: 1, imageUrl }], true)).toBeNull();
    }
  });

  it("keeps a centered uncropped portrait with bilingual caption and responsive layout", () => {
    expect(page).toContain("trpc.cms.leadership.listPublished.useQuery");
    expect(page).toContain('id="founder-portrait"');
    expect(page).toContain("src={founderPortrait}");
    expect(page).toContain("object-contain object-center");
    expect(page).toContain("aspect-[4/5]");
    expect(page).toContain("lg:grid-cols-[1.35fr_0.85fr]");
    expect(page).toContain("width={800}");
    expect(page).toContain("height={1000}");
    expect(page).toContain("<figcaption");
    expect(page).toContain('t("Abhimanyu Mallik", "ଅଭିମନ୍ୟୁ ମଲ୍ଲିକ")');
    expect(page).toContain(
      't("Founder & Director", "ପ୍ରତିଷ୍ଠାତା ଓ ନିର୍ଦ୍ଦେଶକ")'
    );
    expect(page).not.toContain("peoplePortraitTransform");
  });
});
