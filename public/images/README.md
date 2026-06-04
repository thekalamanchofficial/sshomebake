# Brand image folders

Upload optimized photos from Instagram / Google Business Profile:

```
public/images/
  birthday-cakes/
  kids-theme-cakes/
  anniversary-cakes/
  wedding-cakes/
  corporate-cakes/
  eggless-cakes/
  specialty-cakes/
  other/
```

Then update `src/data/gallery.ts` to use local paths, e.g. `/images/birthday-cakes/my-cake.jpg`, and set `isPlaceholder: false`.

Recommended: WebP, max 1600px wide, descriptive filenames for SEO alt text.
