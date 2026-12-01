export const translations = {
  en: {
    nav: {
      about: 'About',
      techstack: 'Tech Stack',
      experience: 'Experience',
      dashboards: 'Dashboards',
      projects: 'Projects',
      certifications: 'Certifications',
      contact: 'Contact',
      toggleTheme: 'Toggle theme',
      toggleLang: 'Switch to Vietnamese',
    },

    about: {
      eyebrow: 'Business Analyst · Data Analyst',
      statusBadge: 'Open to Entry-Level BA / DA Roles · UEH Economics',
      bio: 'Final-year Economics student at University of Economics Ho Chi Minh City (UEH) with hands-on internship experience at TMA Solutions. I bridge business strategy, user-centric design thinking, and data analytics — building SQL views, Star Schema models, and interactive Power BI dashboards to turn raw data into actionable business insights.',
      exploreWork: 'EXPLORE WORK',
      sourceCode: 'GitHub',
      linkedin: 'LinkedIn',
      location: 'Ho Chi Minh City, Vietnam // 10.7626° N, 106.6602° E',
      yearsBadge: 'UEH 2026',
    },

    impact: {
      eyebrow: 'Project Metrics & Capabilities',
      title: 'Analytical & Business Impact',
      subtitle: 'Key figures and deliverables from BI reporting, quantitative/qualitative research, and product design projects.',
      metrics: [
        { value: 109.85, suffix: 'M$', label: 'Sales Volume Analyzed', sub: '31K orders & 19K customers on AdventureWorks2025' },
        { value: 4, suffix: '', label: 'Interactive BI Report Pages', sub: 'Overview, Product, Customer & Territory Analysis' },
        { value: 4, suffix: '', label: 'Featured Portfolio Projects', sub: 'BI Analytics, Design Thinking, Circular F&B & Film' },
        { value: 5, suffix: '', label: 'HSK Chinese Proficiency', sub: 'Bilingual EN/VI + Intermediate-Advanced Mandarin' },
      ],
      chartTitle: 'Analytical & Research Workflow',
      chartBefore: 'Raw Data / Interviews',
      chartAfter: 'BI & Prototype Insights',
    },

    techstack: {
      title: 'Core Expertise',
      card1Title: 'Business Analysis & Product Design',
      card1Desc:
        'Translating user pain points and business goals into structured solutions using Design Thinking, Lean Canvas, STP, PESTEL, and Customer Journey Mapping. Experienced in qualitative coding (NVIVO), financial feasibility in Excel, and UI prototyping in Figma.',
      card1Tags: ['Design Thinking', 'Lean Canvas & STP', 'Financial Feasibility', 'Figma & NVIVO'],
      eduTitle: 'Education',
      eduDegree: 'Bachelor of Economics',
      eduSchool: 'University of Economics Ho Chi Minh City (UEH)',
      gpaLabel: 'Class of 2026',
      dataTitle: 'Data Analytics & Business Intelligence',
      dataDesc:
        'Exploring relational databases in SQL Server (SSMS), creating reporting views, validating data quality, building Star Schema models, and engineering DAX measures for multi-page Power BI dashboards.',
      radarTitle: 'Skill Proficiency Map',
      radarAxes: ['SQL / SSMS', 'Power BI / DAX', 'Excel', 'Business Analysis', 'Design Thinking', 'Research (NVIVO)'],
      skills: [
        {
          name: 'SQL Server & Data Modeling',
          level: 'Proficient',
          desc: 'Database exploration in SSMS, creating fact/dimension SQL views, data quality validation, and Star Schema modeling in Power BI.',
        },
        {
          name: 'Power BI & DAX',
          level: 'Proficient',
          desc: 'Building 4-page interactive executive dashboards (Overview, Product, Customer, Territory) with custom DAX KPIs and bilingual insight reports.',
        },
        {
          name: 'Excel, Research & Prototyping',
          level: 'Advanced',
          desc: 'Financial feasibility modeling in Excel, qualitative interview coding in NVIVO, UI/UX prototyping in Figma, and visual storytelling in Canva.',
        },
      ],
    },

    experience: {
      title: 'Experience & Activities',
      items: [
        {
          role: 'Marketing & Data Operations Intern (Batch 52)',
          company: 'TMA Solutions',
          period: '2026 - November 2026',
          keyStat: 'Integrated Healthcare Platform & Tech Event Operations (Tech4Life, Pharmedi)',
          highlights: [
            'Conducted market research, competitive benchmarking, and product positioning analysis for the Integrated Healthcare Platform project.',
            'Tracked and synthesized campaign performance metrics across enterprise technology exhibitions including Tech4Life and Pharmedi.',
            'Collaborated cross-functionally with product and business teams to standardize reporting templates and translate user feedback into product insights.',
          ],
        },
        {
          role: 'Exchange Program Participant — Creative Advertising & Film Production',
          company: 'Chulalongkorn University (Bangkok, Thailand)',
          period: 'March 01 - March 07, 2026',
          keyStat: 'Short-term Exchange Course: "From Seeing to Thinking to Making"',
          highlights: [
            'Co-wrote scripts, filmed on location, and handled post-production editing for the final commercial video project (Sawadee Bangkok).',
            'Strengthened cross-cultural teamwork and visual storytelling skills under tight production deadlines.',
          ],
        },
      ],
    },

    dashboards: {
      title: 'Power BI Dashboards',
      subtitle: 'Interactive 4-page Business Intelligence report built on the AdventureWorks2025 database.',
      maskNote: 'Dataset: AdventureWorks2025',
      pageNote: 'Click the dashboard preview to explore the SQL scripts, Star Schema & .pbix file on GitHub.',
      items: [
        {
          company: 'Page 1 · AdventureWorks2025',
          title: 'Sales Performance Overview',
          desc: 'Executive summary tracking $109.85M total sales, 31K orders, 19K customers, and $3.49K AOV — highlighting monthly sales trends (FY2022–FY2025), category mix ($95M Bikes), and top 5 territories.',
          tags: ['Power BI', 'DAX', 'KPI Tracking'],
          url: 'https://github.com/qdanba/Sales-Performance-BI-Dashboard',
        },
        {
          company: 'Page 2 · AdventureWorks2025',
          title: 'Product Performance Analysis',
          desc: 'Evaluates 266 active products totaling 275K units sold at a $399.57 average selling price, identifying top revenue generators led by the Mountain-200 series.',
          tags: ['Product Mix', 'DAX', 'SQL Views'],
          url: 'https://github.com/qdanba/Sales-Performance-BI-Dashboard',
        },
        {
          company: 'Page 3 · AdventureWorks2025',
          title: 'Customer Analysis & Segmentation',
          desc: 'Compares B2B Store ($80.49M, 73.27%) vs. Individual ($29.36M, 26.73%) segments across fiscal years, tracking $5.75K sales per customer and top 10 key accounts.',
          tags: ['Segmentation', 'Customer Value', 'Star Schema'],
          url: 'https://github.com/qdanba/Sales-Performance-BI-Dashboard',
        },
        {
          company: 'Page 4 · AdventureWorks2025',
          title: 'Territory & Geographic Analysis',
          desc: 'Breaks down regional revenue across North America (72.24% share, led by US Southwest at $24.18M), Europe, and Pacific markets with drill-down matrix tables.',
          tags: ['Geographic BI', 'Drill-down', 'Power BI'],
          url: 'https://github.com/qdanba/Sales-Performance-BI-Dashboard',
        },
      ],
    },

    projects: {
      title: 'Highlighted Projects',
      all: 'All',
      techStackLabel: 'TOOLS & METHODS',
      viewReport: 'Documentation & Report',
      liveDemo: 'Open Prototype / Link',
      academicBadge: 'Portfolio Project',
      githubTitle: 'GitHub Activity',
      githubSub: 'Contribution graph (qdanba)',
      categories: {
        'business-intelligence': 'Business Intelligence',
        'business-analysis': 'Business & Marketing',
        'product-design': 'Design Thinking & UX',
        'creative-media': 'Creative & Film',
      },
    },

    pagination: {
      prev: 'Prev',
      next: 'Next',
      itemsPerPage: 'Items per page',
      of: 'of',
    },

    certifications: {
      title: 'Certifications & Credentials',
      skillsAcquired: 'Skills Acquired:',
      issued: 'Issued',
      grade: 'Status',
      verify: 'Verify Credential',
      all: 'All',
      categories: {
        'data-analysis': 'Data & Excel',
        'language': 'Languages',
      },
    },

    contact: {
      title: 'Get In Touch',
      subtitle: 'Open for entry-level Business Analyst, Data Analyst, and BI opportunities in Ho Chi Minh City.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Location',
      locationValue: 'Ho Chi Minh City, Vietnam',
    },

    footer: {
      rights: 'All rights reserved.',
    },
  },

  vi: {
    nav: {
      about: 'Giới thiệu',
      techstack: 'Kỹ năng',
      experience: 'Kinh nghiệm',
      dashboards: 'Dashboard',
      projects: 'Dự án',
      certifications: 'Chứng chỉ',
      contact: 'Liên hệ',
      toggleTheme: 'Đổi giao diện',
      toggleLang: 'Switch to English',
    },

    about: {
      eyebrow: 'Business Analyst · Data Analyst',
      statusBadge: 'Sẵn sàng cho vị trí BA / DA Fresher · Kinh tế UEH',
      bio: 'Sinh viên năm cuối ngành Kinh tế tại Đại học Kinh tế TP.HCM (UEH) với kinh nghiệm thực tập tại TMA Solutions. Mình kết nối tư duy chiến lược kinh doanh, Design Thinking và phân tích dữ liệu — xây dựng SQL views, mô hình Star Schema và dashboard Power BI tương tác để chuyển hóa dữ liệu thành quyết định kinh doanh.',
      exploreWork: 'XEM DỰ ÁN',
      sourceCode: 'GitHub',
      linkedin: 'LinkedIn',
      location: 'TP. Hồ Chí Minh, Việt Nam // 10.7626° N, 106.6602° E',
      yearsBadge: 'UEH 2026',
    },

    impact: {
      eyebrow: 'Số Liệu & Năng Lực',
      title: 'Dấu Ấn Phân Tích & Dự Án',
      subtitle: 'Tổng hợp kết quả định lượng từ các dự án Business Intelligence, nghiên cứu người dùng và mô hình kinh doanh.',
      metrics: [
        { value: 109.85, suffix: 'M$', label: 'Quy mô doanh thu phân tích', sub: '31K đơn hàng & 19K khách hàng trên AdventureWorks2025' },
        { value: 4, suffix: '', label: 'Trang Dashboard Power BI', sub: 'Tổng quan, Sản phẩm, Khách hàng & Khu vực' },
        { value: 4, suffix: '', label: 'Dự án Tiêu biểu', sub: 'BI Analytics, Design Thinking, F&B Tuần hoàn & Phim' },
        { value: 5, suffix: '', label: 'Trình độ Tiếng Trung HSK', sub: 'Song ngữ Anh – Việt & Tiếng Trung Trung-Cao cấp' },
      ],
      chartTitle: 'Quy trình Chuyển hóa Dữ liệu & Insight',
      chartBefore: 'Dữ liệu thô / Phỏng vấn',
      chartAfter: 'Dashboard BI & Prototype',
    },

    techstack: {
      title: 'Năng Lực Cốt Lõi',
      card1Title: 'Phân Tích Kinh Doanh & Thiết Kế Sản Phẩm',
      card1Desc:
        'Chuyển hóa "điểm đau" người dùng và mục tiêu kinh doanh thành giải pháp thực tế qua Design Thinking, Lean Canvas, STP, PESTEL và Bản đồ hành trình khách hàng. Thành thạo mã hóa dữ liệu định tính (NVIVO), lập mô hình tài chính khả thi (Excel) và thiết kế Prototype (Figma).',
      card1Tags: ['Design Thinking', 'Lean Canvas & STP', 'Tài chính Khả thi', 'Figma & NVIVO'],
      eduTitle: 'Học Vấn',
      eduDegree: 'Cử nhân Kinh tế',
      eduSchool: 'Đại học Kinh tế TP. Hồ Chí Minh (UEH)',
      gpaLabel: 'Tốt nghiệp 2026',
      dataTitle: 'Phân Tích Dữ Liệu & Business Intelligence',
      dataDesc:
        'Khai phá cơ sở dữ liệu quan hệ trên SQL Server (SSMS), tạo SQL views cho bảng Fact/Dimension, kiểm tra chất lượng dữ liệu, thiết kế Star Schema và viết công thức DAX cho báo cáo Power BI đa trang.',
      radarTitle: 'Bản đồ Năng lực',
      radarAxes: ['SQL / SSMS', 'Power BI / DAX', 'Excel', 'Business Analysis', 'Design Thinking', 'Nghiên cứu (NVIVO)'],
      skills: [
        {
          name: 'SQL Server & Data Modeling',
          level: 'Thành thạo',
          desc: 'Khai phá cấu trúc dữ liệu trên SSMS, viết SQL views chuẩn hóa bảng Fact & Dimension, kiểm tra toàn vẹn dữ liệu và dựng mô hình Star Schema.',
        },
        {
          name: 'Power BI & DAX',
          level: 'Thành thạo',
          desc: 'Xây dựng dashboard tương tác 4 trang (Tổng quan, Sản phẩm, Khách hàng, Khu vực) với các thước đo DAX chuyên sâu và báo cáo phân tích song ngữ.',
        },
        {
          name: 'Excel, Nghiên cứu & Prototype',
          level: 'Chuyên sâu',
          desc: 'Phân tích tài chính khả thi bằng Excel, mã hóa dữ liệu phỏng vấn sâu bằng NVIVO, thiết kế giao diện ứng dụng trên Figma và trực quan hóa trên Canva.',
        },
      ],
    },

    experience: {
      title: 'Kinh Nghiệm & Hoạt Động',
      items: [
       {
          role: 'Thực tập sinh Marketing & Vận hành Dữ liệu (Batch 52)',
          company: 'TMA Solutions',
          period: '2026 - Tháng 11/2026',
          keyStat: 'Dự án Integrated Healthcare Platform & Sự kiện công nghệ (Tech4Life, Pharmedi)',
          highlights: [
