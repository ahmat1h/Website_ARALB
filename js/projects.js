/* =====================================================================
   PROJECTS: the ONE file you edit to add, change or remove a project.
   Each project page is generated from its entry here (template: project.html).

   Required:  id (unique, lowercase, hyphens, no spaces; used in the page address, so don't change it
              once live), title, category ('residential' | 'commercial' | 'smart-home')
   Optional:  location   'Town, area'
              image      'images/...jpg'   main image: card cover and top of the project page
              summary    one-line card text
              overview   short paragraph about the project
              work       paragraph describing the electrical work carried out
              scope      ['item', 'item']       list of works
              highlights ['feature', 'feature'] key features
              gallery    GALLERY shown below the project details. Paths, or { src, caption }:
                         ['images/projects/<id>/image-1.jpg',
                          { src: 'images/projects/<id>/image-2.jpg', caption: 'Optional caption' }]
              focus      'center 30%'  crop focus for the main image
              sample     true          marks a placeholder project
   Anything left empty shows an obvious "to be added" placeholder.
   Gallery images live in images/projects/<id>/. See PROJECTS_GUIDE.md.
   ===================================================================== */
const P = (id, title, category, extra = {}) => Object.assign({
  id, title, category, location: '',
  image: `images/${id}-1.jpg`, gallery: [], sample: false, summary: 'Click for more details'
}, extra);
window.PROJECTS = [


  P('residential-house-private', 'New-Build House Wiring', 'residential', {
    location: 'Harlow',
    image: 'images/Residential Installations/Turk_Harlow/Turk_Harlow7.jpeg',
    summary: 'Complete New Build Electrical Installation',
    overview: 'We completed the full electrical installation for this new-build property, covering everything from the initial wiring and consumer unit installation to lighting, sockets, switches and final fittings. All electrical works were carefully carried out, tested and checked to ensure the property was safe, fully functional and ready for its new owners.',
    work: 'Electrical Design & Planning | First Fix Wiring | Consumer Unit Installation | Second Fix Installation | Lighting Installation | Power & Socket Installation | Kitchen Electrical Works | Bathroom Electrical Works | External Electrical Works | Fire & Safety Systems | Data & Communication | Smart Home Installation | Testing & Commissioning | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Residential Installations/Turk_Harlow/Turk_Harlow.jpeg',
      'images/Residential Installations/Turk_Harlow/Turk_Harlow1.jpeg',
      'images/Residential Installations/Turk_Harlow/Turk_Harlow2.jpeg',
      'images/Residential Installations/Turk_Harlow/Turk_Harlow3.jpeg',
      'images/Residential Installations/Turk_Harlow/Turk_Harlow4.jpeg',
      'images/Residential Installations/Turk_Harlow/Turk_Harlow5.jpeg',
      'images/Residential Installations/Turk_Harlow/Turk_Harlow6.jpeg',
      'images/Residential Installations/Turk_Harlow/Turk_Harlow7.jpeg',
    ]
  }),

  P('residential-flats', 'Flat Full Electrical Transformation', 'residential', {
    location: 'Angel Gate, London',
    image: 'images/AngelGate/AngelGate.jpeg',
    summary: 'Full electrical installation from start to finish.',
    overview: 'We carried out the complete electrical installation for this luxury flat, managing everything from the initial wiring and planning through to lighting, sockets, switches and final fittings. Every detail was carefully finished, with all electrical works tested and checked to ensure everything was safe, functional and finished to a high standard.',
    work: 'First Fix Wiring | Consumer Unit Installation | Second Fix Installation | Lighting Installation | LED & Feature Lighting | Power & Sockets | Kitchen Electrics | Bathroom Electrics | Extractor Fans & Ventilation | Data & Networking | TV & Media Points | Smart Lighting & Controls | Smoke & Heat Alarms | Testing & Inspection ',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/AngelGate/AngelGate.jpeg',
      'images/AngelGate/AngelGate1.jpeg',
      'images/AngelGate/AngelGate2.jpeg',
      'images/AngelGate/AngelGate3.jpeg',
      'images/AngelGate/AngelGate4.jpeg',
      'images/AngelGate/AngelGate5.jpeg',
      'images/AngelGate/AngelGate6.jpeg',
    ]
  }),


  P('residential-flat', 'Flat Renovation', 'residential', {
    location: 'Chelsea, London',
    image: 'images/Residential Installations/Home_renovation/Home_renovation4.jpeg',
    summary: 'Luxury flat with bespoke LED lighting.',
    overview: 'We completed the electrical installation for this luxury flat, with a strong focus on modern LED lighting throughout. The work included feature lighting, recessed LED spotlights, concealed lighting, power points, switches and all final electrical fittings, creating a clean and modern finish throughout the property.',
    work: 'Electrical Design & Planning | First Fix Wiring | Consumer Unit Installation | Second Fix Installation | LED Downlights | LED Strip Lighting | Feature Lighting | Cove & Concealed Lighting | Decorative Lighting | Dimmer Switches & Controls | Power & Sockets | Kitchen Electrics | Bathroom Electrics | Mirror & Vanity Lighting | Extractor Fans | Smart Lighting Controls | Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Residential Installations/Home_renovation/Home_renovation.jpeg',
      'images/Residential Installations/Home_renovation/Home_renovation1.jpeg',
      'images/Residential Installations/Home_renovation/Home_renovation2.jpeg',
      'images/Residential Installations/Home_renovation/Home_renovation3.jpeg',
      'images/Residential Installations/Home_renovation/Home_renovation4.jpeg',
      'images/Residential Installations/Home_renovation/Home_renovation5.jpeg',
      'images/Residential Installations/Home_renovation/Home_renovation6.jpeg',
      'images/Residential Installations/Home_renovation/Home_renovation7.jpeg',
      'images/Residential Installations/Home_renovation/Home_renovation8.jpeg',
    ]
  }),

  P('residential-shed', 'Garden Outbuilding – Electrical Installation', 'residential', {
    location: 'Lewisham, London',
    image: 'images/Residential Installations/Shed/Shed.jpeg',
    summary: 'Complete shed electrical installation.',
    overview: 'We completed the electrical installation for this garden shed, including heating, LED lighting, spotlights, sockets and a dedicated fuse box. The installation provides a practical and comfortable space with all the power and lighting needed for everyday use.',
    work: 'Electrical Planning | Power Supply Installation | Fuse Box Installation | First Fix Wiring | Socket Installation | LED Lighting | Spotlight Installation | Internal Lighting | Heating Installation | Heating Controls | Power Distribution | Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Residential Installations/Shed/Shed.jpeg',
      'images/Residential Installations/Shed/Shed1.jpeg',
      'images/Residential Installations/Shed/Shed2.jpeg',
      'images/Residential Installations/Shed/Shed3.jpeg',
      'images/Residential Installations/Shed/Shed4.jpeg',
      'images/Residential Installations/Shed/Shed5.jpeg',
      'images/Residential Installations/Shed/Shed6.jpeg',
      'images/Residential Installations/Shed/Shed7.jpeg',
      'images/Residential Installations/Shed/Shed8.jpeg'
    ]
  }),

  P('Meti', 'Full House Renovation – Electrical Installation', 'residential', {
    location: 'Enfield, London',
    image: 'images/Residential Installations/Meti/Meti11.jpeg',
    summary: 'Complete electrical installation for a full house renovation.',
    overview: 'We carried out all the electrical work as part of this full house renovation, replacing and upgrading the electrical installation throughout the property. The work included new wiring, lighting, sockets, switches, consumer unit installation and all final fittings, bringing the propertys electrics up to date and ready for modern living.',
    work: 'Electrical Design & Planning | Full Rewiring | First Fix Wiring | Consumer Unit Installation | Second Fix Installation | Lighting Installation | LED Downlights | Feature Lighting | Power & Sockets | Switch Installation | Kitchen Electrics | Bathroom Electrics | Extractor Fans | Smoke & Heat Alarms | Data & Networking | Camera Installation | External Lighting | Heating Controls | Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Residential Installations/Meti/Meti1.jpeg',
      'images/Residential Installations/Meti/Meti2.jpeg',
      'images/Residential Installations/Meti/Meti3.jpeg',
      'images/Residential Installations/Meti/Meti11.jpeg',
      'images/Residential Installations/Meti/Meti21.jpeg',
      'images/Residential Installations/Meti/Meti31.jpeg',
      'images/Residential Installations/Meti/Meti.jpeg',
    ]
  }),


  P('Garden_lights1', 'Garden Lighting', 'residential', {
    location: 'Wembley, London',
    image: 'images/Residential Installations/Garden1/Garden.jpeg',
    summary: 'Garden LED Spotlight Installation.',
    overview: 'Installation of outdoor garden spotlights along the fence to create a clean, modern look and improve garden lighting.',
    work: 'Outdoor Lighting Installation | LED Spotlights | Fence Lighting | Outdoor Cable Installation | Weatherproof Connections | Lighting Controls | Electrical Testing & Inspection',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Residential Installations/Garden1/Garden.jpeg',
      'images/Residential Installations/Garden1/Garden1.jpeg',
      'images/Residential Installations/Garden1/Garden14.jpeg',
      'images/Residential Installations/Garden1/Garden12.jpeg',
      'images/Residential Installations/Garden1/Garden13.jpeg'
    ]
  }),




  /* REVIEW: a restaurant project is filed under Residential in the files supplied; it may belong under Commercial. Change 'residential' if so. */
  P('burger-lobster-kensington', 'Burger & Lobster Kensington', 'commercial', {
    location: 'Kensington, London',
    image: 'images/Commercial Installations/BL_Kensigton/BL_Kensigton4.jpeg',
    summary: 'Commercial Electrical Works',
    overview: 'We carried out electrical works at this restaurant, covering a range of installations and upgrades throughout the premises. The work included lighting, power, electrical fittings and other essential electrical systems to ensure everything was working safely and efficiently.',
    work: 'Commercial Electrical Installation | Lighting Installation | LED Lighting | Feature Lighting | Emergency Lighting | Power & Socket Installation | Distribution Board Works | Circuit Installation | Kitchen Electrics | Bar Area Electrics | Extractor Fans & Ventilation | Fire Alarm Systems | Electrical Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Commercial Installations/BL_Kensigton/BL_Kensigton1.jpeg',
      'images/Commercial Installations/BL_Kensigton/BL_Kensigton2.jpeg',
      'images/Commercial Installations/BL_Kensigton/BL_Kensigton3.jpeg'
    ]
  }),

  P('BL_Bond_street', 'Burger & Lobsters Bond Street', 'commercial', {
    location: 'Bond Street, London',
    image: 'images/Commercial Installations/BL_BondStreet/BL_BondStreet.jpeg',
    summary: 'Restaurant Electrical Works',
    overview: 'We carried out electrical works at Burger & Lobster on Bond Street, covering installations and improvements throughout the restaurant. The work included lighting, power supplies and electrical fittings, helping create a well-lit, practical and fully functioning space for both staff and customers.',
    work: 'Commercial Electrical Installation | Lighting Installation | LED Lighting | Feature Lighting | Power & Socket Installation | Distribution Board Works | Kitchen Electrics | Bar Area Electrics | Extractor Fans & Ventilation | Emergency Lighting | Electrical Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Commercial Installations/BL_BondStreet/BL_BondStreet.jpeg',
      'images/Commercial Installations/BL_BondStreet/BL_BondStreet1.jpeg',
      'images/Commercial Installations/BL_BondStreet/BL_BondStreet2.jpeg'
    ]
  }),

  P('BL_oxford_street', 'Burger & Lobsters Oxford Street', 'commercial', {
    location: 'Oxford Street, London',
    image: 'images/Commercial Installations/BL_OxfordStreet/BL_OxfordStreet.jpeg',
    summary: 'Restaurant Electrical Works – Oxford Street.',
    overview: 'We carried out electrical works at Burger & Lobster on Oxford Street, completing various installations and improvements throughout the restaurant. The work covered lighting, power supplies and electrical fittings, helping maintain a modern, practical and well-functioning environment.',
    work: 'Commercial Electrical Installation | Lighting Installation | LED Lighting | Feature Lighting | Power & Socket Installation | Distribution Board Works | Kitchen Electrics | Bar Area Electrics | Extractor Fans & Ventilation | Emergency Lighting | Electrical Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Commercial Installations/BL_OxfordStreet/BL_OxfordStreet.jpeg',
      'images/Commercial Installations/BL_OxfordStreet/BL_OxfordStreet1.jpeg',
      'images/Commercial Installations/BL_OxfordStreet/BL_OxfordStreet2.jpeg'
    ]
  }),

  P('Fuller_Richmond', 'Fullers Richmond', 'commercial', {
    location: 'Richmond, London',
    image: 'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg1.jpeg',
    summary: 'Indoor & Outdoor Pub Electrical Works.',
    overview: 'We carried out electrical works at a Fullers pub in Richmond, covering both the indoor areas and its large outdoor space. The work included lighting, power installations and electrical fittings throughout the premises, ensuring a practical, well-lit and welcoming environment for customers and staff.',
    work: 'Commercial Electrical Installation | Indoor Lighting | Outdoor Lighting | LED Lighting | Feature Lighting | Garden & Terrace Lighting | Outdoor Power & Sockets | Weatherproof Electrical Installations | Bar Area Electrics | Kitchen Electrics | Emergency Lighting | Distribution Board Works | Electrical Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg1.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg2.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg3.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg4.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg5.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg6.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg7.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg8.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg9.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg10.jpeg',
      'images/Commercial Installations/FullerRichmond/FullerRichmond.jpeg11.jpeg',
    ]
  }),


  P('Kibou Soho', 'Kibou Soho', 'commercial', {
    location: 'Soho, London',
    image: 'images/Commercial Installations/Kibou_Soho/Kibou_Soho4.jpeg',
    summary: 'Pub Electrical Works & LED Feature Lighting.',
    overview: 'We completed electrical works at Kibou in Soho, covering lighting, power installations and electrical fittings throughout the venue. One of the standout features was the installation of LED strip lighting behind the TVs, creating a modern feature wall and adding to the restaurants overall atmosphere.',
    work: 'Commercial Electrical Installation | First Fix Wiring | Second Fix Installation | Consumer Unit Works | LED Lighting | LED Strip Lighting | TV Feature Wall Lighting | Decorative Lighting | Power & Socket Installation | Bar Area Electrics | Kitchen Electrics | Emergency Lighting | Distribution Board Works | Electrical Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Commercial Installations/Kibou_Soho/Kibou_Soho4.jpeg',
      'images/Commercial Installations/Kibou_Soho/Kibou_Soho5.jpeg',
      'images/Commercial Installations/Kibou_Soho/Kibou_Soho6.jpeg',
      'images/Commercial Installations/Kibou_Soho/Kibou_Soho7.jpeg',
    ]
  }),


  P('Poons', 'Poons Aldwych', 'commercial', {
    location: 'Soho, London',
    image: 'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych.jpeg',
    summary: 'Complete Restaurant Electrical Renovation.',
    overview: 'We carried out a complete electrical renovation at Poons in Aldwych, covering the entire restaurant, including the kitchen and dining areas. The work included new electrical installations, power supplies, lighting and decorative hanging lights, bringing the space together with a fresh, modern finish.',
    work: 'Commercial Electrical Installation | Full Electrical Rewiring | First Fix Wiring | Second Fix Installation | Kitchen Electrics | Restaurant Lighting | Hanging Light Installation | Decorative Lighting | LED Lighting | Power & Socket Installation | Distribution Board Installation | Emergency Lighting | Extractor Fans & Ventilation | Electrical Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych1.jpeg',
      'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych2.jpeg',
      'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych3.jpeg',
      'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych4.jpeg',
      'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych5.jpeg',
      'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych6.jpeg',
      'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych7.jpeg',
      'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych8.jpeg',
      'images/Commercial Installations/Poons_Aldwych/Poons_Aldwych9.jpeg'
    ]
  }),


  P('Pub Brixton', 'Pub Brixton', 'commercial', {
    location: 'Brixton, London',
    image: 'images/Commercial Installations/PubBrixton/PubBrixton5.jpeg',
    summary: 'Indoor & Outdoor Electrical Installation.',
    overview: 'We carried out electrical works at a pub in Brixton, covering both the indoor and outdoor areas. The installation included internal lighting, outdoor lighting and external heating systems, helping create a comfortable and welcoming space for customers throughout the year.',
    work: 'Commercial Electrical Installation | Indoor Lighting | Outdoor Lighting | LED Lighting | Feature Lighting | Garden & Terrace Lighting | Outdoor Heating Systems | Heating Controls | Outdoor Power & Sockets | Weatherproof Electrical Installations | Bar Area Electrics | Emergency Lighting | Electrical Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Commercial Installations/PubBrixton/PubBrixton.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton1.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton2.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton3.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton4.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton5.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton6.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton7.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton8.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton9.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton10.jpeg',
      'images/Commercial Installations/PubBrixton/PubBrixton11.jpeg',
    ]
  }),

  P('Pub_Harrow', 'Pub Harrow', 'commercial', {
    location: 'Brixton, London',
    image: 'images/Commercial Installations/PubHarrow/PubHarrow7.jpeg',
    summary: 'Indoor, Outdoor & Car Park Lighting.',
    overview: 'We carried out electrical works at a pub in Harrow, covering both indoor and outdoor areas. The work included internal lighting, garden and terrace lighting, external heating systems and dedicated lighting for the car park, providing a well-lit and comfortable environment for customers and staff.',
    work: 'Commercial Electrical Installation | Indoor Lighting | Outdoor Lighting | LED Lighting | Feature Lighting | Garden & Terrace Lighting | Car Park Lighting | Outdoor Heating Systems | Heating Controls | Outdoor Power & Sockets | Weatherproof Electrical Installations | Bar Area Electrics | Emergency Lighting | Electrical Testing & Inspection | Electrical Certification',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Commercial Installations/PubHarrow/PubHarrow.jpeg',
      'images/Commercial Installations/PubHarrow/PubHarrow1.jpeg',
      'images/Commercial Installations/PubHarrow/PubHarrow2.jpeg',
      'images/Commercial Installations/PubHarrow/PubHarrow3.jpeg',
      'images/Commercial Installations/PubHarrow/PubHarrow4.jpeg',
      'images/Commercial Installations/PubHarrow/PubHarrow5.jpeg',
      'images/Commercial Installations/PubHarrow/PubHarrow6.jpeg',
      'images/Commercial Installations/PubHarrow/PubHarrow7.jpeg',
      'images/Commercial Installations/PubHarrow/PubHarrow8.jpeg'
    ]
  }),

  P('Watford', 'Local Restaurant', 'commercial', {
    location: 'Watford',
    image: 'images/Commercial Installations/Restaurant_Watford/Restaurant_Watford.jpeg',
    summary: 'Large Outdoor Terrace Heating Installation.',
    overview: 'We installed an outdoor heating system for a restaurant with seating for around 20 tables. The installation was designed to keep the outdoor space warm and comfortable, allowing customers to enjoy the area throughout the colder months.',
    work: 'Outdoor Heating Installation | Electric Patio Heaters | Heating Controls | Power Supply Installation | Electrical Connections | Outdoor Cable Installation | Weatherproof Electrical Fittings | Electrical Testing & Inspection',
    highlights: ['Full-rewiring', 'Led Strips'],
    gallery: [
      'images/Commercial Installations/Restaurant_Watford/Restaurant_Watford.jpeg',
      'images/Commercial Installations/Restaurant_Watford/Restaurant_Watford1.jpeg',
      'images/Commercial Installations/Restaurant_Watford/Restaurant_Watford2.jpeg',
      'images/Commercial Installations/Restaurant_Watford/Restaurant_Watford3.jpeg',
    ]
  }),
  P('smart-home-system', 'Smart home system', 'smart-home', { image: 'images/smarthome.jpg', sample: true })
];
