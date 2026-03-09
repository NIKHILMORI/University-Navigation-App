const https = require('https');

const query = `
  [out:json];
  area["name"="Vishwakarma Government Engineering College"]->.vgec;
  (
    way(area.vgec)["building"];
    node(area.vgec);
  );
  out center;
`;

const options = {
  hostname: 'overpass-api.de',
  port: 443,
  path: '/api/interpreter',
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'Content-Length': query.length
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    try {
      const parsed = JSON.parse(data);
      console.log(JSON.stringify(parsed.elements.filter(e => e.tags && e.tags.name).map(e => ({
        name: e.tags.name,
        lat: e.lat || (e.center && e.center.lat),
        lon: e.lon || (e.center && e.center.lon)
      })), null, 2));
    } catch(e) { console.error('Parse error'); }
  });
});

req.write(query);
req.end();
