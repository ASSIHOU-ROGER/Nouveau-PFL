const fs = require('fs');

const path = 'src/components/CertificationsView.tsx';
let content = fs.readFileSync(path, 'utf8');

// 1. Add pdfPath?: string; to interface
content = content.replace(
  "  image: string; // path to SVG or 'css-mock'",
  "  image: string; // path to SVG or 'css-mock'\n  pdfPath?: string;"
);

// 2. Add the objects to certificationsData array
const newCerts = fs.readFileSync('generated_certs.txt', 'utf8');
content = content.replace(
  "  }\n];",
  "  },\n" + newCerts + "];"
);

// 3. Update the download link
content = content.replace(
  "href={`/certs/roger_assihou_${selectedCert.id.replace(/-/g, '_')}.pdf`}",
  "href={selectedCert.pdfPath || `/certs/roger_assihou_${selectedCert.id.replace(/-/g, '_')}.pdf`}"
);

fs.writeFileSync(path, content);
console.log('Done!');
