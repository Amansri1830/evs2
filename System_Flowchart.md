# EcoTrack — System flowchart

```mermaid
flowchart TD
    A([Start]) --> B[Resident opens EcoTrack]
    B --> C[Enter name, area, waste type and pickup date]
    C --> D{Required fields valid?}
    D -- No --> E[Show validation message]
    E --> C
    D -- Yes --> F[Generate request ID]
    F --> G[Save request]
    G --> H[Display request in tracking table]
    H --> I[Collector reviews request]
    I --> J[Update status]
    J --> K[Save updated status]
    K --> L[Refresh dashboard counts]
    L --> M[Admin searches and monitors requests]
    M --> N([End / continue tracking])
```

## Input → Processing → Output summary
- **Input:** resident details, pickup area, waste category, requested date and collector status.
- **Processing:** validate fields, create request ID, save record, calculate totals and filter records.
- **Output:** tracking ID, pickup status, searchable request list and collection dashboard.
