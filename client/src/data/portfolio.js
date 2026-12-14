// Editable placeholders — replace with your real info or manage via admin dashboard.
export const fallbackData = {
  profile: {
  name: 'Mohammednur Jemal',
  roles: ['Full-Stack Developer', 'Android Developer', 'Technology Enthusiast'],
  tagline: 'Turning Ideas Into Powerful Digital Solutions.',
  intro: "I'm a passionate software developer building modern web and Android applications. I love solving real-world problems with clean architecture, thoughtful UI/UX, and reliable backends.",
  photo: '',
  aboutPhoto: '',
  cvUrl: '',
  available: true,
  location: 'Ethiopia',
  email: 'your.email@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://linkedin.com/in/your-username',
  twitter: '',
  facebook: '',
  instagram: '',
  telegram: '',
  youtube: '',
  tiktok: ''
},
  skills: [
    {
      category: 'Frontend Development',
      items: [
        { name: 'HTML5', level: 'Proficient' },
        { name: 'CSS3', level: 'Proficient' },
        { name: 'JavaScript', level: 'Advanced' },
        { name: 'React.js', level: 'Advanced' },
        { name: 'Responsive Web Design', level: 'Advanced' },
        { name: 'Tailwind CSS', level: 'Advanced' },
        { name: 'Modern UI/UX Development', level: 'Intermediate' }
      ]
    },
    {
      category: 'Backend Development',
      items: [
        { name: 'Node.js', level: 'Advanced' },
        { name: 'Express.js', level: 'Advanced' },
        { name: 'REST APIs', level: 'Advanced' },
        { name: 'Authentication & Authorization', level: 'Intermediate' },
        { name: 'JWT Authentication', level: 'Intermediate' },
        { name: 'Socket.IO', level: 'Intermediate' },
        { name: 'Real-time Communication', level: 'Intermediate' },
        { name: 'Backend Architecture', level: 'Intermediate' }
      ]
    },
    {
      category: 'Database Technologies',
      items: [
        { name: 'MongoDB', level: 'Advanced' },
        { name: 'Mongoose', level: 'Advanced' },
        { name: 'Database Design', level: 'Intermediate' },
        { name: 'Data Modeling', level: 'Intermediate' },
        { name: 'CRUD Operations', level: 'Proficient' }
      ]
    },
    {
      category: 'Android Development',
      items: [
        { name: 'Android Studio', level: 'Intermediate' },
        { name: 'Kotlin', level: 'Intermediate' },
        { name: 'Android Application Development', level: 'Intermediate' },
        { name: 'Mobile UI Development', level: 'Intermediate' },
        { name: 'Android App Architecture', level: 'Beginner' }
      ]
    },
    {
      category: 'Programming Languages',
      items: [
        { name: 'JavaScript', level: 'Advanced' },
        { name: 'Kotlin', level: 'Intermediate' },
        { name: 'Java', level: 'Intermediate' },
        { name: 'C++', level: 'Intermediate' }
      ]
    },
    {
      category: 'Development Tools',
      items: [
        { name: 'Visual Studio Code', level: 'Advanced' },
        { name: 'Android Studio', level: 'Intermediate' },
        { name: 'Git', level: 'Advanced' },
        { name: 'GitHub', level: 'Advanced' },
        { name: 'npm', level: 'Advanced' },
        { name: 'Postman', level: 'Intermediate' },
        { name: 'PowerShell', level: 'Intermediate' },
        { name: 'Command Line', level: 'Intermediate' },
        { name: 'MongoDB Compass', level: 'Intermediate' }
      ]
    },
    {
      category: 'Advanced Technologies & Integrations',
      items: [
        { name: 'LiveKit', level: 'Intermediate' },
        { name: 'WebRTC Concepts', level: 'Beginner' },
        { name: 'Real-time Video Conferencing', level: 'Intermediate' },
        { name: 'WebSocket Communication', level: 'Intermediate' },
        { name: 'Google Authentication', level: 'Intermediate' },
        { name: 'Facebook Authentication', level: 'Beginner' },
        { name: 'Third-party API Integration', level: 'Intermediate' },
        { name: 'Vercel Deployment', level: 'Intermediate' }
      ]
    }
  ],
  projects: [
    {
      _id: 'online-academy',
      title: 'Online Academy',
      category: 'Web Development',
      description: 'A modern online learning platform connecting students, teachers and administrators with live virtual classrooms and real-time messaging.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'LiveKit', 'JWT'],
      features: [
        'Student, Teacher & Administrator dashboards',
        'Course creation and management',
        'Student enrollment',
        'Live virtual classrooms & video conferencing',
        'Real-time messaging & academy community chat',
        'Notifications and announcements',
        'Learning materials and PDFs',
        'Multilingual interface',
        'Authentication and authorization'
      ],
      status: 'In Progress',
      image: '',
      github: '', // add real URL
      live: ''    // add real URL
    },
    {
      _id: 'dalonline',
      title: 'DalOnline',
      category: 'Web Development',
      description: 'A modern digital platform project currently in development. Details will be updated as the project progresses.',
      tech: ['React.js', 'Node.js', 'MongoDB'],
      features: ['To be announced as development continues'],
      status: 'In Progress',
      image: '',
      github: '',
      live: ''
    },
    {
      _id: 'bus-booking',
      title: 'Bus Booking & Transport Management System',
      category: 'Web Development',
      description: 'A digital transportation platform that simplifies passenger transportation, online booking, driver recruitment, and administrative management.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Kotlin'],
      features: [
        'Online bus booking',
        'Passenger registration',
        'Route management',
        'Fixed-price transportation',
        'Location sharing',
        'Driver recruitment',
        'Driver application with CV & supporting documents',
        'Employee management',
        'Booking management',
        'Notifications',
        'Administrative dashboard'
      ],
      status: 'In Progress',
      image: '',
      github: '',
      live: ''
    },
    {
      _id: 'muslim-scientists',
      title: 'Muslim Scientists',
      category: 'Android Applications',
      description: 'An Android application presenting information about Muslim scientists and their contributions to science and civilization.',
      tech: ['Kotlin', 'Android Studio'],
      features: ['Offline browsing of scientists', 'Clean mobile UI', 'Educational content'],
      status: 'Completed',
      image: '',
      github: '',
      live: ''
    },
    {
      _id: 'multicalendar',
      title: 'MultiCalendar & Prayer-Time App',
      category: 'Android Applications',
      description: 'An Android application exploring calendar functionality and prayer-time calculations, including Ethiopian calendar support.',
      tech: ['Kotlin', 'Android Studio'],
      features: ['Ethiopian calendar support', 'Prayer-time calculations', 'Clean mobile UI'],
      status: 'Completed',
      image: '',
      github: '',
      live: ''
    },
    {
      _id: 'portfolio',
      title: 'Personal Portfolio',
      category: 'Web Development',
      description: 'This portfolio itself — a demonstration of my development abilities, creativity, and technical growth.',
      tech: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'MongoDB'],
      features: ['Dark/light theme', 'Admin content management', 'Animated UI', 'Contact form with backend'],
      status: 'Completed',
      image: '',
      github: '',
      live: ''
    }
  ],
  experience: [
    { year: '2022', title: 'Programming Journey Begins', description: 'Started learning programming fundamentals with C++, Java and problem solving.' },
    { year: '2023', title: 'Frontend Development', description: 'Learned HTML, CSS, JavaScript, React.js and modern UI development.' },
    { year: '2023', title: 'Backend Development', description: 'Explored Node.js, Express.js, REST APIs, authentication and database design.' },
    { year: '2024', title: 'Full-Stack Applications', description: 'Built full-stack apps such as Online Academy with real-time messaging and video.' },
    { year: '2024', title: 'Android Development', description: 'Explored Kotlin and Android Studio; built Android applications.' },
    { year: '2024', title: 'Real-time & Integrations', description: 'Worked with Socket.IO, LiveKit, WebRTC concepts and third-party auth.' }
  ],
  certificates: [
    { title: 'Certificate Title (Placeholder)', issuer: 'Issuing Organization', date: 'YYYY', link: '', image: '' },
    { title: 'Course Completion (Placeholder)', issuer: 'Online Platform', date: 'YYYY', link: '', image: '' }
  ],
  services: [
    { title: 'Website Development', description: 'Modern, responsive and performant websites.', icon: 'Globe' },
    { title: 'Full-Stack Web Applications', description: 'End-to-end applications with secure backends.', icon: 'Layers' },
    { title: 'Backend API Development', description: 'REST APIs with authentication and clean architecture.', icon: 'Server' },
    { title: 'Database Design', description: 'Data modeling and scalable database design.', icon: 'Database' },
    { title: 'Responsive Website Design', description: 'Beautiful interfaces that work on every device.', icon: 'Smartphone' },
    { title: 'Android Application Development', description: 'Native Android apps with Kotlin.', icon: 'TabletSmartphone' },
    { title: 'Real-Time Chat Integration', description: 'Socket.IO powered real-time messaging.', icon: 'MessageSquare' },
    { title: 'Video Conferencing Integration', description: 'LiveKit / WebRTC-based video solutions.', icon: 'Video' },
    { title: 'Website Maintenance', description: 'Ongoing support, updates and improvements.', icon: 'Wrench' }
  ]
}
