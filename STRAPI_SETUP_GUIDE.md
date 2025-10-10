# Strapi CMS Setup Guide for Imperial Wire & Cable

This guide will walk you through setting up all the content types in Strapi for the Imperial Wire & Cable website.

## Prerequisites

- Strapi is running locally: `npm run develop`
- Access to admin panel: http://localhost:1337/admin
- Admin account created

## Setup Order

Follow this order to create content types (some depend on others):

1. Industry
2. Product Category
3. Certification
4. Timeline Event
5. FAQ
6. Resource
7. Homepage (Single Type)
8. About Page (Single Type)
9. Contact Info (Single Type)

---

## 1. Industry Content Type

**Path**: Content-Type Builder → Create new collection type → "Industry"

### Fields:

| Field Name | Type | Settings |
|------------|------|----------|
| name | Text | Required, Unique |
| slug | UID (based on name) | Required, Unique |
| description | Rich Text | Required |
| icon | Text | Optional (emoji or icon code) |
| content | Rich Text | Required (full page content) |
| featured_image | Media (Single) | Optional |
| capabilities | JSON | Optional |
| notable_projects | JSON | Optional |
| order | Number (integer) | Optional (for sorting) |
| seo_title | Text | Optional |
| seo_description | Text | Optional |
| published_at | DateTime | Optional |

### After Creating:
1. **Save** the content type
2. Go to **Settings → Roles → Public**
3. Enable: `find` and `findOne` for Industry
4. **Save**

### Add Sample Data:
1. Go to **Content Manager → Industry**
2. Create entries:
   - Government & Federal (slug: government-federal)
   - Defense & Military (slug: defense-military)
   - OEM Manufacturing (slug: oem-manufacturing)
   - Commercial (slug: commercial)

---

## 2. Product Category Content Type

**Path**: Content-Type Builder → Create new collection type → "Product Category"

### Fields:

| Field Name | Type | Settings |
|------------|------|----------|
| name | Text | Required, Unique |
| slug | UID (based on name) | Required, Unique |
| description | Rich Text | Required |
| featured_image | Media (Single) | Optional |
| specifications | JSON | Optional |
| features | JSON | Optional |
| applications | JSON | Optional |
| datasheet | Media (Single file) | Optional |
| order | Number (integer) | Optional |
| seo_title | Text | Optional |
| seo_description | Text | Optional |

### Permissions:
Settings → Roles → Public → Enable `find` and `findOne`

### Sample Data:
- Military Spec Wire (slug: military-spec-wire)
- Hookup Wire (slug: hookup-wire)
- Coaxial Cable (slug: coaxial-cable)
- Control Cable (slug: control-cable)

---

## 3. Certification Content Type

**Path**: Content-Type Builder → Create new collection type → "Certification"

### Fields:

| Field Name | Type | Settings |
|------------|------|----------|
| name | Text | Required |
| slug | UID | Required, Unique |
| description | Text (Long) | Optional |
| logo | Media (Single image) | Optional |
| certificate_file | Media (Single file) | Optional |
| issued_by | Text | Optional |
| valid_until | Date | Optional |
| order | Number (integer) | Optional |

### Permissions:
Settings → Roles → Public → Enable `find` and `findOne`

### Sample Data:
- ISO 9001:2015
- AS9100D
- MIL-SPEC Certified
- GSA Contract Holder

---

## 4. Timeline Event Content Type

**Path**: Content-Type Builder → Create new collection type → "Timeline Event"

### Fields:

| Field Name | Type | Settings |
|------------|------|----------|
| year | Number (integer) | Required |
| title | Text | Required |
| description | Text (Long) | Required |
| image | Media (Single) | Optional |
| order | Number (integer) | Required (for sorting) |

### Permissions:
Settings → Roles → Public → Enable `find` and `findOne`

### Sample Data:
- 1979: Company Founded
- 1985: First Federal Contract
- 2000: ISO 9001 Certification
- 2010: Defense Industry Expansion

---

## 5. FAQ Content Type

**Path**: Content-Type Builder → Create new collection type → "FAQ"

### Fields:

| Field Name | Type | Settings |
|------------|------|----------|
| question | Text | Required |
| answer | Rich Text | Required |
| category | Enumeration | Values: General, Compliance, Ordering, Technical, Shipping |
| order | Number (integer) | Optional |

### Permissions:
Settings → Roles → Public → Enable `find` and `findOne`

---

## 6. Resource Content Type

**Path**: Content-Type Builder → Create new collection type → "Resource"

### Fields:

| Field Name | Type | Settings |
|------------|------|----------|
| title | Text | Required |
| slug | UID (based on title) | Required, Unique |
| excerpt | Text | Required |
| content | Rich Text | Required |
| type | Enumeration | Values: Guide, Article, Datasheet, Whitepaper |
| featured_image | Media (Single) | Optional |
| downloadable_file | Media (Single) | Optional |
| published_at | DateTime | Required |
| seo_title | Text | Optional |
| seo_description | Text | Optional |

### Permissions:
Settings → Roles → Public → Enable `find` and `findOne`

---

## 7. Homepage (Single Type)

**Path**: Content-Type Builder → Create new single type → "Homepage"

### Fields:

| Field Name | Type | Settings |
|------------|------|----------|
| hero_headline | Text | Required |
| hero_subheadline | Text | Required |
| hero_cta_primary_text | Text | Required |
| hero_cta_primary_link | Text | Required |
| hero_cta_secondary_text | Text | Optional |
| hero_cta_secondary_link | Text | Optional |
| hero_background_image | Media (Single) | Optional |
| company_founded_year | Number | Required |
| years_in_business | Number | Required |
| stats_clients_served | Number | Optional |
| stats_products_available | Number | Optional |
| featured_industries | Relation | Many-to-many with Industry |
| featured_capabilities | Relation | Many-to-many with Product Category |

### Permissions:
Settings → Roles → Public → Enable `find`

---

## 8. About Page (Single Type)

**Path**: Content-Type Builder → Create new single type → "About Page"

### Fields:

| Field Name | Type | Settings |
|------------|------|----------|
| company_story | Rich Text | Required |
| mission_statement | Text (Long) | Optional |
| vision_statement | Text (Long) | Optional |
| founded_year | Number | Required |
| location | Text | Optional |
| certifications | Relation | Many-to-many with Certification |
| timeline_events | Relation | Many-to-many with Timeline Event |

### Permissions:
Settings → Roles → Public → Enable `find`

---

## 9. Contact Info (Single Type)

**Path**: Content-Type Builder → Create new single type → "Contact Info"

### Fields:

| Field Name | Type | Settings |
|------------|------|----------|
| phone | Text | Required |
| email | Email | Required |
| address_line_1 | Text | Required |
| address_line_2 | Text | Optional |
| city | Text | Required |
| state | Text | Required |
| zip_code | Text | Required |
| business_hours | Text (Long) | Required |
| map_embed_url | Text (Long) | Optional |

### Permissions:
Settings → Roles → Public → Enable `find`

---

## Post-Setup Checklist

### 1. Add Content
- [ ] Create at least 4 industries
- [ ] Create at least 4 product categories
- [ ] Add company certifications
- [ ] Create timeline events
- [ ] Add 10-15 FAQs
- [ ] Fill in Homepage content
- [ ] Fill in About Page content
- [ ] Fill in Contact Info

### 2. Configure Permissions
- [ ] Verify all content types have Public role `find` and `findOne` enabled
- [ ] Single types should have Public role `find` enabled

### 3. Test API Endpoints
Test these URLs in your browser (local):
- http://localhost:1337/api/industries
- http://localhost:1337/api/product-categories
- http://localhost:1337/api/certifications
- http://localhost:1337/api/faqs
- http://localhost:1337/api/resources
- http://localhost:1337/api/homepage?populate=*
- http://localhost:1337/api/about-page?populate=*
- http://localhost:1337/api/contact-info

### 4. Commit and Push
```bash
git add .
git commit -m "Add content types for Imperial Wire & Cable"
git push
```

### 5. Deploy to Strapi Cloud
- Push triggers automatic deployment
- Wait for deployment to complete
- Add production content in Strapi Cloud admin panel

---

## Tips

### Using Relations
When setting up relations (like `featured_industries` on Homepage):
1. In field settings, choose "Relation"
2. Select the target content type
3. Choose relationship type (usually "Many-to-many")

### Populating Relations in API
To get related data, add `?populate=*` to API URLs:
```
http://localhost:1337/api/homepage?populate=*
```

### JSON Field Format
For JSON fields like `capabilities` or `specifications`, use arrays:
```json
["Capability 1", "Capability 2", "Capability 3"]
```

Or objects for more structure:
```json
{
  "key1": "value1",
  "key2": "value2"
}
```

---

## Troubleshooting

### Content Type Not Appearing in API
- Check permissions: Settings → Roles → Public
- Ensure content is published (not draft)
- Restart Strapi server

### Relations Not Showing
- Add `?populate=*` to API URL
- Or specify exact relations: `?populate[0]=featured_industries`

### Server Restart After Changes
Strapi automatically restarts when you save content type changes. Wait for the restart to complete before testing.

---

## Next Steps

After setting up Strapi:
1. Update Next.js frontend to fetch real data from Strapi
2. Replace placeholder data with API calls
3. Test all pages with real content
4. Add more content as needed
5. Configure production environment variables