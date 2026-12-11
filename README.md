# EcoTrack — Smart Waste Collection and Tracking System

## Project summary
EcoTrack is a web-based prototype that helps residents submit waste pickup requests and lets collection staff update pickup progress. An administrator can view request totals and filter/search requests. It demonstrates how digital tracking can improve the visibility and coordination of local waste collection.

## Run the prototype
1. Download and extract `Waste_Collection_Tracking_System.zip`.
2. Open the extracted folder.
3. Double-click `index.html` or open it in a web browser.
4. Submit a request using the resident form.
5. In the Pickup Requests table, change a status to simulate a collector update.
6. Search or filter requests to inspect the dashboard.

No installation or server is required. This is a front-end demonstration. Data is stored in the browser's localStorage on the same device/browser. It is not a production service and does not send real notifications or GPS updates.

## Technology
- HTML5 — page structure and forms.
- CSS3 — responsive user interface.
- JavaScript — request creation, filtering, dashboard counts and status updates.
- Browser localStorage — persistence for prototype data.

## Suggested future full-system architecture
A production version could use a React or Flutter client, Python Flask/Node.js API, MySQL database, role-based login, GPS-enabled collector app and map/route service. These are proposed extensions, not features implemented in this prototype.

## Project files
- `index.html` — user interface.
- `style.css` — styling and responsive layout.
- `app.js` — prototype logic and local data storage.
- `EVS_Project_Report.md` — assignment-ready report content.
- `System_Flowchart.md` — system flowchart.
