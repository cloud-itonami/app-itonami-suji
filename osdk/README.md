<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-suji — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-suji-v1`
- **Display Name**: Suji Posture Load Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sujiPostureLoadToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sujiPostureLoadToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SujiPosture` (PK: `entityId`) — A named joint-angle configuration representing a specific body posture fed into the forward-kinematics chain.
- `KinematicChain` (PK: `entityId`) — The 3D spatial arrangement produced by forward kinematics (suji.methods.pose) from a given posture.
- `CervicalLoad` (PK: `entityId`) — Computed cervical-spine compression force derived from static inverse dynamics (RNEA gravity term) validated against Hansraj 2014.
- `MuscleRecruitment` (PK: `entityId`) — Load distribution across antagonist muscle pairs using the Crowninshield-Brand model, producing Hill-type tension and %MVC values.
- `StrainDose` (PK: `entityId`) — Cumulative dose of mechanical strain over a working period, computed via the power-law model (suji.methods.strain).
- `EvidenceArtifact` (PK: `entityId`) — A captured verification artifact (JSON check, screenshot, or manifest) produced by the bot or CI pipeline for a specific posture run.
