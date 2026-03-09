# Tru Vacate Cleaning Melbourne

## Current State
- Full website with Home, Services, 6 service detail pages, About, Contact pages
- React + TanStack Router frontend with useMetaTags hook for SEO
- Existing service pages follow a layout: hero header with breadcrumb, main content (2/3) + sidebar (1/3)
- No suburb-specific landing pages exist

## Requested Changes (Diff)

### Add
- 20 dedicated suburb pages under `/suburbs/<suburb-slug>` (e.g. `/suburbs/south-yarra`, `/suburbs/brunswick`, etc.)
- Each suburb page: ~400 words of Australian-English, active voice, simple language (10-year-old readable), semantically optimised
- Each page has unique title tag, meta description, and canonical URL
- A "Service Areas" section on the Home page with internal links to all suburb pages (for SEO)
- A shared `SuburbPage` component to avoid code duplication across suburb pages
- Suburb pages registered in App.tsx router

### Modify
- `HomePage.tsx` — add a "We Service These Melbourne Suburbs" grid section with internal links to each suburb page (placed above the FAQ section)

### Remove
- Nothing removed

## Implementation Plan

1. Create `src/pages/suburbs/SuburbPage.tsx` — reusable component that takes suburb data as props (name, slug, nearby suburbs, SEO fields, body content)
2. Create suburb data file `src/pages/suburbs/suburbsData.ts` with all 20 suburbs: name, slug, title, meta description, intro, h2 sections (5 sections × ~80 words = 400 words), list of nearby suburbs
3. Create individual suburb route files that import SuburbPage with their data (or generate dynamic routing from a slug param)
4. Add suburb routes to `App.tsx`
5. Add "Service Areas" link grid to `HomePage.tsx` above the FAQ section

### Suburbs covered (20):
South Yarra, Brunswick, Carlton, Richmond, Fitzroy, St Kilda, Prahran, Hawthorn, Toorak, Caulfield, Oakleigh, Glen Waverley, Ringwood, Box Hill, Doncaster, Camberwell, Moonee Ponds, Footscray, Williamstown, Frankston
