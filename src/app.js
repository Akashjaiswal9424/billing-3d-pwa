console.log("3D Multi-Tenant Billing PWA Initializing...");
document.getElementById('appRoot').innerHTML = `
  <div style="padding: 2rem; font-family: sans-serif; text-align: center;">
    <h1 style="color: #2563eb;">3D Billing PWA</h1>
    <p>System initialized. Ready for shop setup.</p>
  </div>
`;

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
    .then(() => console.log('Service Worker Registered'));
}
