-- Owner-requested removal of the screenshot-matched interview photo only.
-- Retain the CMS record, stored original, other event photos and programme story.
UPDATE `gallery_photos`
SET `isPublished` = 0,
    `isHomepageFeatured` = 0
WHERE `id` = 30006
  AND `imageUrl` = 'https://cxjy0gqflcaufkda.public.blob.vercel-storage.com/abhiara-images/press/reviewed-ground/pratibha-samman-committee.jpeg';
