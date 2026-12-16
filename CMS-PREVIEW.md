# CMS preview

Build the landing site with NEXT_PUBLIC_EDITOR_ORIGIN set to the trusted editor origin, including scheme and port (for example http://localhost:5173). It defaults to the landing site's origin.

Use components/PreviewFrame.tsx in the React editor. It has no dependencies beyond React. Give its parent a definite width and height for each device size.

```tsx
<PreviewFrame siteUrl="http://localhost:3000/" landing={draft.content.landing} />
```

Replace the example URL with the trusted landing page URL including any base path. Keep that URL in deployment configuration, outside editable content. Pass a new landing object on each edit. The frame sends only the landing fields to the selected origin. The embedded homepage skips the published fetch and uses its existing styles, animations, models and assets. Theme toggles in preview do not save to browser storage.
