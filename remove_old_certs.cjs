const fs = require('fs');
const path = 'src/components/CertificationsView.tsx';
let content = fs.readFileSync(path, 'utf8');

const startMarker = "  {\n    id: 'ifri-2025',";
const endMarker = "  {\n    id: 'UC-01881603-d0db-402b-ab2b-694c27061895',";

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex !== -1 && endIndex !== -1) {
  content = content.slice(0, startIndex) + content.slice(endIndex);
  fs.writeFileSync(path, content);
  console.log("Old certifications removed.");
} else {
  console.log("Could not find markers.");
}
