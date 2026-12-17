<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-cofog-03.2 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cofog-03-v1`
- **Display Name**: COFOG-03.2 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `cofog032ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cofog032ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Cofog032SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (COFOG-03.2).
- `Cofog032ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `Cofog032CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting COFOG-03.2 concepts to external registries.
- `Cofog032Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for COFOG-03.2.
