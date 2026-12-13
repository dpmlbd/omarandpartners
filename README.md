# OMAR & PARTNERS — CORPORATE DIGITAL PLATFORM REPORT

**Document Classification:** Proprietary & Confidential  
**Organization:** Omar & Partners (ONP)  
**Headquarters:** 13/A SS Khaled Road (L-4, B-1), Kazir Dewri, Chattogram-4000, Bangladesh  
**Official Contact:** `info@onp-bd.com` | `+8801711828646`

---

## 1. Executive Summary

This document provides a formal executive and architectural overview of the **Omar & Partners (ONP)** corporate digital platform. The platform serves as the unified digital presence, portfolio archive, and administrative content management system for Omar & Partners and its operating subsidiaries.

Established in 2015, Omar & Partners operates as a multi-disciplinary holding group delivering integrated solutions across architecture, engineering, interior design, construction, and project management. By consolidating specialized operating entities under a single parent structure, the group eliminates contractor fragmentation and maintains end-to-end quality control from initial feasibility through post-construction commissioning.

---

## 2. Corporate Ecosystem & Operating Entities

The Omar & Partners ecosystem is structured around a holding parent and specialized operating divisions:

| Entity | Classification | Primary Scope | Portal Route |
| :--- | :--- | :--- | :--- |
| **Omar & Partners** | Holding Company | Group governance, executive strategy, unified client contracting, brand & leadership oversight | `/` |
| **Kolpoporishor** | Consultancy | Urban & architectural planning, 3D modeling, sustainable design, engineering consultancy, and approval drawings | `/kolpoporishor` |
| **Kolpokowsol** | Consultancy & Construction | Interior design, residential, hospitality, corporate & wellness environments, site implementation, and construction | `/kolpokowsol` |
| **INEX** | Project Management & Development | Material intelligence, procurement, and project management *(Currently in development — Launching Soon)* | `/inex` |

---

## 3. Unified Service Lifecycle & Core Capabilities

Both **Kolpoporishor** and **Kolpokowsol** operate under a unified five-stage project lifecycle designed to bring designers, engineers, and consultants together under a single coordinated framework:

1. **Planning & Architecture**  
   Urban and architectural planning, 3D modeling, sustainable design, and government approval drawings.
2. **Engineering**  
   Comprehensive sub-soil investigation, seismic analysis, structural design, and full MEP (Mechanical, Electrical, Plumbing) and fire safety systems.
3. **Interior Design**  
   Functional space planning, 3D interior views, site implementation, and supervision.
4. **Program Management**  
   Cost estimation, project scheduling, contract bidding, government agency coordination, and strict construction inspection.
5. **Post-Construction**  
   As-built building commissioning, control system validation, warranty reviews, and post-occupancy evaluations.

---

## 4. Client Engagement Models

The platform communicates three structured engagement frameworks tailored to client scope:

- **Mode 01 — Specialist Commission:** Direct appointment of Kolpoporishor or Kolpokowsol for focused architectural, engineering, or interior scopes under division-level leadership.
- **Mode 02 — Turnkey Group Delivery:** Synchronized dual-division execution combining consultancy and construction under a single master contract and unified executive accountability.
- **Mode 03 — Material Partnership *(Upcoming)*:** Strategic material specification, sourcing, and logistics coordination under INEX.

---

## 5. Platform Structure & Functional Overview

### 5.1 Public-Facing Portal (`app/`)

- **Group Landing (`/`)**: Presents the holding company overview, ecosystem diagram, selected works showcase, competitive advantages, client testimonials, and published articles.
- **About (`/about`)**: Details corporate history since 2015, executive leadership profiles, formal messages from the CEO and COO, mission and vision statements, core values, organizational growth strategy, and milestone timeline.
- **Companies (`/companies`)**: Provides an ecosystem overview, services bento summary, curated project gallery, and engagement model specifications.
- **Division Portals (`/kolpoporishor`, `/kolpokowsol`, `/inex`)**: Dedicated entity pages featuring division overviews, core capabilities, filterable project portfolios, curated spatial galleries (limited to 20 items per division), and official social channels (Facebook, LinkedIn, Instagram).
- **Articles (`/articles`, `/articles/[slug]`)**: Editorial repository for spatial monographs, architectural analyses, and technical essays.
- **Teams (`/teams`)**: Directory of principals, architects, engineers, and operational specialists.
- **Brands (`/brands`)**: Brand identity guidelines and official corporate assets.
- **Careers (`/careers`)**: Active recruitment listings and application workflows.
- **Contact (`/contact`)**: Corporate inquiry submission, interactive location mapping, and direct division contact channels.
- **Legal & Compliance (`/legal`)**: Privacy Policy, Terms & Conditions, and Cookie Policy documentation.

### 5.2 Administrative & Content Management (`/admin`)

The platform includes a role-protected administrative portal enabling authorized personnel to manage:

- Architectural and interior project portfolios (including cross-division project assignments and media uploads)
- Published articles and editorial essays
- Leadership and team roster entries
- Client testimonials and career openings
- Moderator accounts and access controls

---

## 6. Technical Architecture Summary

The platform is engineered on a modern, type-safe web stack optimized for performance, visual precision, and maintainability:

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `16.2.10` (App Router) & React `19.2.4` |
| **Language** | TypeScript `5` |
| **Styling & Design System** | Tailwind CSS `v4`, shadcn/Base UI primitives, custom light/dark theme tokens |
| **Motion & Visual Effects** | `motion` (`12.42.2`), `rough-notation` |
| **Backend & Storage** | Supabase (`@supabase/supabase-js`, `@supabase/ssr`) |
| **Media Processing** | `sharp` for server-side image optimization |
| **Communications & Validation** | `nodemailer` for transactional inquiries, `zod` for schema validation |

---

## 7. Proprietary Rights Notice

This software, its source code, architectural assets, photography, and corporate documentation are the exclusive private property of **Omar & Partners**. Unauthorized copying, distribution, modification, or external deployment without explicit written authorization from company leadership is strictly prohibited.

---

*Copyright © 2026 Omar & Partners. All rights reserved.*
