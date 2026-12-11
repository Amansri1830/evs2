# EVS Assignment Report
## Smart Waste Collection and Tracking System (EcoTrack)

**Subject:** Environmental Studies and E-Waste Management  
**Subject Code:** BCS508  
**Semester:** V — ISE/CSE  
**Selected environmental problem:** Inefficient and poorly monitored waste collection

### 1. Problem statement
In some residential areas, waste collection can be delayed or missed. Residents may not know whether a pickup request has been received or when it will be collected. Collection teams and local administrators may also lack a single, organized view of pending and completed pickups. Poor coordination can contribute to waste remaining in public spaces and can reduce the effectiveness of waste segregation.

### 2. Proposed digital solution
EcoTrack is a web-based Waste Collection Tracking System. Residents can submit a pickup request by entering their name, area, waste category and preferred collection date. Collection staff can update each request as Pending, In Progress or Collected. An administrator can monitor the total number of requests, pending pickups, active collections and completed pickups.

The proposed system is an original student concept. The submitted prototype demonstrates the core request and tracking workflow using sample data.

### 3. Technologies used
| Technology | Purpose |
|---|---|
| HTML5 | Structure of forms, dashboard and request table |
| CSS3 | Responsive layout and visual design |
| JavaScript | Form handling, filtering, status updates and dashboard calculations |
| Browser localStorage | Saving prototype requests in the same browser |

**Possible technologies for an expanded version:** Flask or Node.js for backend APIs, MySQL for centralized storage, role-based authentication for residents/collectors/admins, and GPS/map services for vehicle location and route planning. These are future enhancements, not implemented in the current prototype.

### 4. Input data required and possible sources
| Input data | Purpose | Possible source |
|---|---|---|
| Resident name or user ID | Identify the person submitting a request | Resident registration/form |
| Area, street or location | Identify the pickup location | Resident input; verified municipal ward/street list |
| Waste category | Support segregation and suitable handling | Resident selection; waste-segregation categories |
| Preferred pickup date | Help schedule collection | Resident input |
| Request status | Track collection progress | Collection worker update |
| Collection date/time | Maintain a record of completed pickups | Collector app/system timestamp |

The prototype uses manually entered sample data. A real deployment would obtain verified area and ward information from the relevant municipal authority and request/status information from registered residents and collection staff. Personal data should be protected and only necessary details should be collected.

### 5. Working of the system: Input → Processing → Output

**Input**
- Resident enters name, area/street, waste category, preferred pickup date and optional notes.
- Collector selects a request and submits its latest status.
- Administrator searches or filters requests.

**Processing**
- JavaScript validates required form fields.
- The system creates a unique request ID and stores the request in browser localStorage.
- The dashboard counts total, pending, in-progress and collected requests.
- Search and status filters display matching requests.
- When a collector changes a status, the record and dashboard are updated.

**Output**
- A pickup request with a unique tracking ID.
- A visible request list with category, location, date and current status.
- Updated collection statistics for monitoring.
- A searchable view of pending and completed requests.

### 6. Expected environmental benefits
1. **Reduced waste accumulation:** Better visibility of pending pickups can help teams identify delayed collection.
2. **Improved waste segregation:** Recording wet, dry, plastic and e-waste categories encourages residents to separate waste.
3. **Better recycling support:** Separately identifying recyclable and electronic waste can help direct them to appropriate handling channels.
4. **More efficient collection planning:** A centralized request list can help administrators identify areas with repeated or high pickup demand.
5. **Greater public participation:** A simple request and tracking process can encourage residents to report collection needs.

These are expected benefits; the prototype does not itself measure or guarantee reductions in waste or emissions.

### 7. Prototype link / demonstration
**Prototype supplied:** `index.html` in the project ZIP. Open it in a modern web browser to demonstrate request submission, status tracking, search, filters and dashboard counts.

**Important limitation:** This is a front-end prototype. It uses browser localStorage and sample records; it does not connect to a municipal database, real collection vehicles, GPS, maps, SMS or a live server. The prototype can be extended into a multi-user application with a backend and database.

### 8. Conclusion
EcoTrack demonstrates how a simple digital platform can organize waste pickup requests and make collection progress visible to residents and administrators. By recording waste categories and request statuses, the proposed solution supports better coordination, segregation and recycling awareness. A future version with a centralized database, authenticated users and GPS-based collection updates could be tested with a local community.

### 9. Demonstration steps
1. Open `index.html`.
2. Review the dashboard sample statistics.
3. Submit a new request with a resident name, area, category and date.
4. Find the new request in the Pickup Requests table.
5. Change its status from Pending to In Progress and then Collected.
6. Observe the dashboard counts update.
7. Use the search box and status filter.
