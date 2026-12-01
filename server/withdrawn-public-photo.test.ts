import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { isWithdrawnPublicPhoto } from "../shared/withdrawnPublicPhotos";

const { rows, getDb } = vi.hoisted(() => {
  const rows = [
    {
      id: 30006,
      imageUrl:
        "https://cxjy0gqflcaufkda.public.blob.vercel-storage.com/abhiara-images/press/reviewed-ground/pratibha-samman-committee.jpeg",
      isPublished: true,
    },
    {
      id: 30007,
      imageUrl:
        "https://cxjy0gqflcaufkda.public.blob.vercel-storage.com/abhiara-images/press/reviewed-ground/pratibha-samman-group.jpeg",
      isPublished: true,
    },
    {
      id: 9,
      imageUrl: "https://example.org/another-programme.webp",
      isPublished: true,
    },
  ];
  const query = {
    where: vi.fn().mockResolvedValue(rows),
    then: (resolve: (value: typeof rows) => unknown) =>
      Promise.resolve(rows).then(resolve),
  };
  return {
    rows,
    getDb: vi.fn().mockResolvedValue({
      select: () => ({ from: () => ({ orderBy: () => query }) }),
    }),
  };
});
vi.mock("./db.js", () => ({ getDb }));
import { getGalleryPhotos } from "./cms-db";

describe("owner-withdrawn Pratibha Samman interview photo", () => {
  it("omits only the withdrawn source from public API output even with an older published flag", async () => {
    expect(await getGalleryPhotos(true)).toEqual([rows[1], rows[2]]);
  });

  it("retains the record in Admin and does not block a different replacement URL", async () => {
    expect(await getGalleryPhotos(false)).toEqual(rows);
    expect(
      isWithdrawnPublicPhoto("https://example.org/replacement-approved.jpeg")
    ).toBe(false);
    expect(isWithdrawnPublicPhoto(rows[1].imageUrl)).toBe(false);
  });

  it("blocks storage and legacy URL forms with query strings or encoded filename", () => {
    for (const url of [
      rows[0].imageUrl,
      `${rows[0].imageUrl}?cache=old`,
      "/images/pratibha-samman-committee.jpeg",
      "/images/pratibha-samman-%63ommittee.jpeg",
    ]) {
      expect(isWithdrawnPublicPhoto(url)).toBe(true);
    }
    expect(isWithdrawnPublicPhoto(null)).toBe(false);
    expect(isWithdrawnPublicPhoto(undefined)).toBe(false);
  });

  it("removes only the selected legacy registry entry and keeps other event photos", () => {
    expect(
      existsSync("client/public/images/pratibha-samman-committee.jpeg")
    ).toBe(false);
    const registry = JSON.parse(
      readFileSync("client/public/images/images.json", "utf8")
    );
    expect(
      registry.images.some((image: { file: string }) =>
        isWithdrawnPublicPhoto(image.file)
      )
    ).toBe(false);
    expect(
      registry.images.some(
        (image: { file: string }) => image.file === "pratibha-samman-group.jpeg"
      )
    ).toBe(true);
  });

  it("records a precise, reversible unpublish without deleting records or other programme data", () => {
    const sql = readFileSync(
      "drizzle/0031_withdraw_pratibha_interview_photo.sql",
      "utf8"
    );
    expect(sql).toContain("`id` = 30006");
    expect(sql).toContain("`isPublished` = 0");
    expect(sql).toContain("`isHomepageFeatured` = 0");
    expect(sql).toContain(rows[0].imageUrl);
    expect(sql).not.toMatch(/DELETE\s+FROM|DROP\s+TABLE|30007/i);
  });
});
