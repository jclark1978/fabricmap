# Data sources and relationship model

## Fortinet product catalog

The site began with a user-supplied Fortinet Security Fabric product guide dated December 2026. The product list, solution area labels, descriptions, official product pages, data sheets, documentation, videos, and other resource links are maintained in `data.js`.

Primary resources:

- [Fortinet](https://www.fortinet.com/)
- [Fortinet product documentation](https://docs.fortinet.com/)
- [FortiGuard Labs](https://fortiguard.fortinet.com/)
- [Fortinet video library](https://video.fortinet.com/)
- [Fortinet ordering guides](https://www.fortinet.com/resources/ordering-guides)

## Alliance partner catalog

`partners.js` contains the user-provided alliance catalog from December 20, 2026 (schema version 1.0). The catalog identifies its source as the [Fortinet alliance partner directory](https://www.fortinet.com/partners/partnerships/alliance-partners).

Snapshot totals:

| Metric | Count |
| --- | ---: |
| Alliance partners | 344 |
| Partners with listed product integrations | 265 |
| Partners with resources | 221 |
| Fortinet product labels | 29 |
| Functionality categories | 17 |

Each partner record contains a name, description, functionality categories, listed Fortinet product integrations, resource links, a logo URL, and a partner-page link when available. Partner logos load from the source URLs when accessible, with initials shown as a fallback.

The full directory retains all 344 partners. Product-specific map associations use the listed product integrations, not inferred from the description or functionality. FortiRecorder maps to the combined FortiCamera and FortiRecorder node. The five catalog labels without a corresponding node in the current map (Private Cloud, Public Cloud, FortiTester, FortiCWP, and Container FortiOS) are still available in the partner directory. A product with no listed partner does not imply that the product has no integrations.

## Graph relationships

The Fortinet-to-Fortinet graph groups related or complementary solution roles. A shared relationship or line is not necessarily a supported product-to-product integration. Alliance edges reflect the explicit partner catalog associations for the selected product; the selected partner may also connect to other visible products whose names appear in its listing.

Consult the official documentation and partner integration resources before using the map as an architecture, procurement, or compatibility reference. Catalog data and links are a point-in-time snapshot and have not been independently revalidated for this export.
