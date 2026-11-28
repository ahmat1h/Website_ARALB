/* ===== EDIT THIS FILE to change company details, categories, services and testimonials. =====
   PROJECTS now live in js/projects.js (see PROJECTS_GUIDE.md). */
window.SITE = {
  name: 'ARALB Electrical Ltd',
  email: 'aralbelectrical@gmail.com',        // PLACEHOLDER
  phone: '+44 74 91 39 3516',              // PLACEHOLDER  
  web3formsKey: '508917a0-23c2-41b9-8021-96544d3a188e',                      // PASTE your Web3Forms Access Key here (see README.md). Public by design.
  formEndpoint: 'https://api.web3forms.com/submit',
  aboutImage: 'images/Ardi',  
  categories: [
    { slug: 'residential', title: 'Residential Installations', intro: 'Electrical work for private homes, from full rewires to considered lighting and power layouts.', image: 'images/residential1.jpg' },
    { slug: 'commercial', title: 'Commercial Installations', intro: 'Electrical installations for offices, retail and other commercial spaces.', image: 'images/Commercial_lights.png' },
    { slug: 'smart-home', title: 'Smart Home Systems', intro: 'Connected and controllable systems for modern homes.', image: 'images/smarthome.jpg' }],
  services: [
    {
      slug: 'electrical-installations', title: 'Electrical installations', tag: 'New circuits, outlets and fittings', image: '/images/electrical_inst.jpg', cats: ['residential', 'commercial'],
      summary: 'Professional electrical installation for new developments, renovations and existing properties.',
      body: 'Each installation is planned around how the space will be used and delivered with attention to safety, functionality and quality.'
    },
    {
      slug: 'fuse-board-upgrades', title: 'Fuse board upgrades', tag: 'Consumer units and protection', image: '/images/fusebox.jpg', cats: ['residential'],
      summary: 'Modern consumer units that bring safer circuit protection to homes and small businesses.',
      body: 'We replace and upgrade ageing fuse boards, then test the installation on completion so you know it is ready for the way you live and work today.'
    },
    {
      slug: 'lighting', title: 'Lighting', tag: 'Fittings, fixtures and systems', image: '/images/lighting2.jpg', cats: ['residential', 'commercial', 'smart-home'],
      summary: 'Tailored lighting solutions that enhance the appearance, atmosphere and function of a space.',
      body: 'From considered residential schemes to commercial lighting, we supply and install fittings and controls to suit the room and the brief.'
    },
    {
      slug: 'repairs-fault-finding', title: 'Repairs and fault finding', tag: 'Diagnosis and repair', image: '/images/electricalrepairs.jpg', cats: ['residential', 'commercial', 'industrial'],
      summary: 'Methodical diagnosis and repair of electrical faults, returning systems to safe, reliable operation.',
      body: 'We trace the cause rather than just the symptom, then carry out the repair neatly and explain clearly what was found.'
    },
    {
      slug: 'fire-alarms-detection', title: 'Fire alarms and detection', tag: 'Alarms and detectors', image: '/images/firealarm1.jpg', cats: ['residential', 'commercial'],
      summary: 'Supply and installation of fire alarm and carbon monoxide detection to help protect people and property.',
      body: 'We advise on suitable detection for your property and install it tidily, with the system explained to you at handover.'
    },
    /* slug had an "&" which broke ?s= links; tag/summary/body rewritten to match the service title (they described cabling). */
    {
      slug: 'camera-installation-ev-chargers', title: 'Camera Installation & EV Chargers', tag: 'Security cameras and charge points', image: '/images/camera.jpg', cats: ['residential', 'commercial'],
      summary: 'Neat installation of security cameras and electric vehicle charge points for homes and businesses.',
      body: 'We plan cable routes and power supplies carefully so cameras and chargers are installed tidily, work reliably and are explained to you at handover.'
    }
  ].map(s => Object.assign({ image: `images/svc-${s.slug}.jpg` }, s)),
  /* SAMPLE TESTIMONIALS: invented examples to show the layout. Replace with genuine client feedback (and permission) before launch. */
  testimonials: [
    { sample: true, q: 'From the first visit to the final handover the team were organised, tidy and easy to deal with. The finish throughout the house is excellent.', by: 'Homeowner, Chelsea', tag: 'Residential installation' },
    { sample: true, q: 'They worked around our trading hours and kept us informed at every stage. The lighting, heating and power are exactly as we specified.', by: 'Business owner, Watford', tag: 'Commercial installation' }]
};
