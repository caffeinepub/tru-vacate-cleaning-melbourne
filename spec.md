# Tru Vacate Cleaning Melbourne

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full multi-page website for Tru Vacate Cleaning Melbourne (vacate/bond cleaning company in Melbourne)
- Pages: Home, Services, About, Contact, individual service pages
- 3000+ words of semantically optimised, skimmable content in Australian English, active voice, readable by a 10-year-old
- Each service page has 400-word SEO description
- Branded images on every page with descriptive alt text for SEO
- Google Site Verification meta tag in <head>: `<meta name="google-site-verification" content="LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU" />`
- Title tags, meta descriptions, Open Graph tags for all pages
- WhatsApp contact button: 0488841883
- Contact form that sends emails from customer's account to humptydumptybondcleaning@gmail.com (email address not visible on site)
- FAQ section on home page answering all 12 questions:
  1. What is Bond Cleaning and why is it required?
  2. Why is bond cleaning important?
  3. How much for a bond clean?
  4. What is full bond cleaning?
  5. Which are top rated bond cleaning companies near me? (list of 5 companies with 100-word descriptions and websites, Tru Bond Cleaning at #5 with https://trubondcleaningbrisbane.com)
  6. Which cleaning products are best for bond cleaning?
  7. How much does professional bond cleaning typically cost?
  8. What products are best for bond cleaning carpets? (with product links)
  9. How to choose a reliable bond cleaner?
  10. Can I book a bond cleaning company online with Satisfaction Guarantee?
  11. How much is a cleaner per hour in Melbourne?
  12. How much is end of lease clean in Australia? How much to pay a cleaner for 3 hours? What is the 20 minute rule in cleaning?

### Modify
- Nothing (new project)

### Remove
- Nothing (new project)

## Implementation Plan
1. Generate branded hero images, service images, team/about image
2. Select no special Caffeine components (contact form uses mailto: approach)
3. Generate Motoko backend with contact form lead storage
4. Build React frontend:
   - Navigation with logo
   - Home page: hero, services overview, why choose us, FAQ accordion, CTA
   - Services page with individual service cards linking to detail pages
   - Individual service pages (vacate cleaning, bond cleaning, carpet cleaning, oven cleaning, window cleaning, bathroom/kitchen cleaning) each 400 words
   - About page
   - Contact page with form (sends to humptydumptybondcleaning@gmail.com via mailto)
   - Floating WhatsApp button
   - SEO meta tags on every page (react-helmet or equivalent)
   - Google site verification tag in index.html <head>
   - Footer with NAP (name, address, phone)
