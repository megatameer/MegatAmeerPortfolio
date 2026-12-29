export const projects = {
  keretacare: {
    slug: 'keretacare',
    number: '01',
    name: 'KeretaCare',
    type: 'PRODUCT JOURNAL / APPLIED AI',
    year: '2026',
    layout: 'product',
    heroImage: '/images/keretacare/app-dashboard.webp',
    heroImageAspect: 'tall',
    heroImageFit: 'contain',
    heroImageCaption: 'KeretaCare mobile application dashboard',
    subtitle: 'AI-Based Predictive Vehicle Maintenance and Fault Diagnosis System',
    summary:
      'An AI-powered mobile application designed to help vehicle owners assess battery and tyre conditions, identify potential faults and receive maintenance recommendations.',
    overview:
      'KeretaCare brings vehicle information, condition assessment and maintenance guidance into one mobile experience. The application combines a Flutter interface, a Python backend, a MySQL database and machine-learning components for battery and tyre assessment.',
    technologies: ['Flutter', 'Dart', 'Python', 'FastAPI', 'MySQL', 'Artificial Neural Networks', 'ResNet50', 'PyTorch'],
    metrics: [
      { value: '98.28%', label: 'Battery assessment · ANN test accuracy' },
      { value: '88.26%', label: 'Tyre image classification · ResNet50 test accuracy' },
    ],
    features: [
      { title: 'Vehicle management', detail: 'Manage supported vehicle profiles, including Perodua Bezza, Proton Saga and Honda Civic.' },
      { title: 'Battery assessment', detail: 'Use an ANN-based model to classify battery symptoms and support a combined vehicle diagnosis.' },
      { title: 'Tyre image assessment', detail: 'Use image classification to assess tyre condition across Good, Moderate and Damaged classes.' },
      { title: 'Maintenance records', detail: 'Review diagnosis history, maintenance recommendations and generated PDF reports.' },
    ],
    architecture: {
      client: { title: 'Flutter application', detail: 'User interface · vehicle profiles · diagnosis workflow' },
      backend: { title: 'FastAPI backend', detail: 'API endpoints · validation · inference orchestration' },
      services: [
        { title: 'AI assessment', detail: 'Battery ANN · tyre ResNet50 image classification' },
        { title: 'MySQL database', detail: 'Application records · vehicle data · diagnosis history' },
      ],
    },
    gallery: [],
    contribution:
      'Development work spans the Flutter mobile application, FastAPI backend integration, battery and tyre assessment models, diagnosis history, maintenance recommendations and PDF report generation.',
  },
  trident: {
    slug: 'trident',
    number: '02',
    name: 'TRIDENT',
    type: 'TECHNICAL DOSSIER / COMPUTER VISION',
    year: '2026',
    layout: 'atlas',
    heroImage: '/images/trident/detection-dashboard.webp',
    heroImageAspect: 'wide',
    heroImageFit: 'contain',
    subtitle: 'Threat Recognition & Identification for Defense-oriented Naval Tracking',
    summary:
      'A computer vision project using YOLOv8m to detect and classify maritime vessels across nine vessel classes.',
    overview:
      'TRIDENT explores vision-based maritime vessel recognition. The system uses YOLOv8m to identify vessel classes from imagery and was designed as a visual complement to the Automatic Identification System (AIS), rather than relying on AIS signals as an input.',
    technologies: ['Python', 'YOLOv8m', 'Computer Vision', 'Deep Learning'],
    metrics: [
      { value: '86.7%', label: 'Overall mAP@50 · held-out data' },
      { value: '88.6%', label: 'TLDM vessel mAP@50' },
      { value: '98.8%', label: 'Foreign military vessel mAP@50' },
    ],
    features: [
      { title: 'Vessel detection', detail: 'Apply YOLOv8m object detection to identify vessel instances in visual input.' },
      { title: 'Nine vessel classes', detail: 'Classify detected vessels using the project’s defined nine-class taxonomy.' },
      { title: 'Visual evidence', detail: 'Present annotated detection examples and model evaluation outputs for review.' },
      { title: 'AIS as a complement', detail: 'Provide a vision-based capability designed to complement AIS, including situations where a vessel may not broadcast AIS signals.' },
    ],
    workflow: [
      { title: 'Visual input', detail: 'Approved maritime imagery supplied to the detection workflow.' },
      { title: 'YOLOv8m inference', detail: 'Object detection and vessel-class prediction.' },
      { title: 'Detection output', detail: 'Bounding boxes, predicted classes and confidence values.' },
      { title: 'Model evaluation', detail: 'Performance reviewed using held-out evaluation data and mAP@50.' },
    ],
    recognition: [
      { title: 'Overall Champion', event: 'Strategic Electronic Defence Innovation Challenge (SEDIC), 2026' },
      { title: 'Visual Track Winner', event: 'Strategic Electronic Defence Innovation Challenge (SEDIC), 2026' },
      { title: 'Exhibition presentation', event: 'Festival of Ideas and MINDEF Innovation Day, 2026' },
    ],
    gallery: [
      { title: 'MINDEF Innovation Day', detail: 'TRIDENT project exhibition and presentation', src: '/images/gallery/mindef-innovation-day.webp', tone: 'blue', aspect: 'landscape', fit: 'contain' },
    ],
    contribution:
      'Contributed to the YOLOv8m-based maritime vessel detection and classification project, covering nine vessel classes and evaluated using held-out data. TRIDENT is the project associated with the SEDIC 2026 entry.',
  },
  windows: {
    slug: 'windows-11-migration',
    number: '03',
    name: 'Windows 11 Migration',
    type: 'OPERATIONS REPORT / ENTERPRISE IT',
    year: '2025',
    layout: 'operations',
    heroImage: '/images/windows-migration/windows-11-banner.webp',
    heroImageAspect: 'landscape',
    heroImageFit: 'contain',
    subtitle: 'Enterprise migration support · Great Eastern Malaysia & Brunei',
    summary:
      'Enterprise IT migration support involving device preparation, user data backup, operating system upgrades and post-migration verification.',
    overview:
      'Supported enterprise IT activities during the Windows 11 migration, including user and device preparation, data backup, operating system upgrades and post-migration checks.',
    technologies: ['Windows 11', 'ServiceNow', 'Active Directory', 'Cisco Secure Client', 'Trellix Drive Encryption', 'OneDrive'],
    workflow: [
      { title: 'User preparation', detail: 'Coordinate preparation and explain the data-backup steps required before migration.' },
      { title: 'Data backup', detail: 'Support backup of user data to OneDrive or approved shared folders.' },
      { title: 'System migration', detail: 'Assist with operating system upgrades and required Windows updates.' },
      { title: 'Post-migration checks', detail: 'Verify user data, installed software and network connectivity.' },
      { title: 'User support', detail: 'Help resolve post-migration issues and confirm the device is usable.' },
    ],
    scope: [
      'Device preparation and deployment support.',
      'User data backup and transfer support.',
      'Windows 11 upgrades and updates.',
      'Post-migration verification of data, software and network connectivity.',
      'Enterprise end-user troubleshooting and service request handling.',
    ],
    context: [
      { value: '216', label: 'total assigned IT service requests handled during the internship period' },
      { value: '2', label: 'Great Eastern operating locations referenced in the migration work' },
    ],
    gallery: [],
    contribution:
      'Supported migration delivery through user and device preparation, data backup, Windows 11 upgrades, post-migration checks and end-user support.',
  },
};
