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
      bio: 'Final-year Economics student at University of Economics Ho Chi Minh City (UEH) with hands-on internship experience at TMA Solutions. I bridge business strategy and data analytics — designing Star Schema models, writing SQL & DAX, and building interactive Power BI dashboards to turn operational data into actionable decisions.',
      exploreWork: 'EXPLORE WORK',
      sourceCode: 'GitHub',
      linkedin: 'LinkedIn',
      location: 'Ho Chi Minh City, Vietnam // 10.7626° N, 106.6602° E',
      yearsBadge: 'UEH 2026',
    },

    impact: {
      eyebrow: 'Highlights & Capabilities',
      title: 'Analytical & Business Impact',
      subtitle: 'Key deliverables across business intelligence, quantitative market research, and enterprise projects.',
      metrics: [
        { value: 100, suffix: '%', label: 'Star Schema Modeling', sub: 'End-to-end BI architecture on AdventureWorks2025' },
        { value: 4, suffix: '+', label: 'Analytics & Business Projects', sub: 'Power BI, PLS-SEM Research & Financial Modeling' },
        { value: 4, suffix: '', label: 'Languages & BI Core Tools', sub: 'SQL Server, Power BI (DAX), Excel & SmartPLS 4' },
        { value: 5, suffix: '', label: 'HSK Chinese Proficiency', sub: 'Bilingual EN/VI + Intermediate-Advanced Mandarin' },
      ],
      chartTitle: 'Analytical Workflow Efficiency',
      chartBefore: 'Manual Excel',
      chartAfter: 'SQL + Power BI',
    },

    techstack: {
      title: 'Core Expertise',
      card1Title: 'Business Analysis & Strategy',
      card1Desc:
        'Translating business requirements into structured workflows (AS-IS / TO-BE), user stories, and measurable KPIs. Experienced in market research, business model canvas design, and financial projection modeling.',
      card1Tags: ['Requirement Analysis', 'KPI & Metrics', 'Business Modeling', 'Market Research'],
      eduTitle: 'Education',
      eduDegree: 'Bachelor of Economics',
      eduSchool: 'University of Economics Ho Chi Minh City (UEH)',
      gpaLabel: 'Class of 2026',
      dataTitle: 'Data Analytics & Business Intelligence',
      dataDesc:
        'End-to-end data preparation in SQL Server, dimensional modeling (Star Schema), DAX calculation design, and multivariate quantitative analysis using SmartPLS 4, SPSS, and AMOS.',
      radarTitle: 'Skill Proficiency Map',
      radarAxes: ['SQL', 'Power BI / DAX', 'Excel', 'Business Analysis', 'Quantitative (PLS-SEM)', 'Data Modeling'],
      skills: [
        {
          name: 'SQL & Data Modeling',
          level: 'Proficient',
          desc: 'SQL Server Management Studio (SSMS): CTEs, Window Functions, complex JOINs, data cleaning, and Star Schema dimensional modeling.',
        },
        {
          name: 'Power BI & DAX',
          level: 'Proficient',
          desc: 'Interactive executive dashboards, time-intelligence DAX measures (YoY, MoM, Gross Margin), drill-through reports, and KPI scorecards.',
        },
        {
          name: 'Excel & Quantitative Tools',
          level: 'Advanced',
          desc: 'Pivot Tables, Power Query, financial projections, plus structural equation modeling (PLS-SEM) with SmartPLS 4, SPSS, and AMOS.',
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
            'Contributed to market research, competitive benchmarking, and product positioning reports for the Integrated Healthcare Platform project.',
            'Tracked and analyzed campaign performance metrics across enterprise technology exhibitions including Tech4Life and Pharmedi.',
            'Collaborated cross-functionally with product and business teams to standardize reporting templates and synthesize user feedback into actionable product insights.',
          ],
        },
        {
          role: 'Lead Researcher & Business Model Designer',
          company: 'UEH Academic & Startup Projects (The Loop, Minh Lac, GIGO)',
          period: '2025 - 2026',
          keyStat: 'Applied Design Thinking, PLS-SEM Econometrics & Financial Projections',
          highlights: [
            'Designed the market research framework and conducted PLS-SEM quantitative analysis (SmartPLS 4) on Gen Z consumer behavior for The Loop second-hand fashion platform.',
            'Built end-to-end business models, service blueprints, and financial projection spreadsheets for Minh Lac Elderly Daycare & Rehabilitation Center and GIGO Smoothie.',
          ],
        },
      ],
    },

    dashboards: {
      title: 'Power BI Dashboards',
      subtitle: 'Interactive BI solutions turning relational datasets into clear commercial insights.',
      maskNote: 'Built on AdventureWorks2025 & enterprise sample datasets',
      pageNote: 'Click to explore the GitHub repository, SQL scripts, and DAX documentation.',
      items: [
        {
          company: 'Personal BI Portfolio Project',
          title: 'Sales Performance BI Dashboard (AdventureWorks2025)',
          desc: 'End-to-end sales performance analytics solution built on AdventureWorks2025. Structured a Star Schema data model, engineered time-intelligence DAX measures, and visualized revenue, profit margin, and regional sales drivers.',
          tags: ['Power BI', 'DAX', 'Star Schema', 'SQL Server'],
          url: 'https://github.com/qdanba/Sales-Performance-BI-Dashboard',
        },
      ],
    },

    projects: {
      title: 'Highlighted Projects',
      all: 'All',
      techStackLabel: 'TOOLS & METHODS',
      viewReport: 'View Details',
      liveDemo: 'Open Link',
      academicBadge: 'UEH Project',
      githubTitle: 'GitHub Activity',
      githubSub: 'Contribution graph (qdanba)',
      categories: {
        'business-intelligence': 'Business Intelligence',
        'market-research': 'Market Research',
        'business-analysis': 'Business Analysis',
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
      bio: 'Sinh viên năm cuối ngành Kinh tế tại Đại học Kinh tế TP.HCM (UEH) với kinh nghiệm thực tập tại TMA Solutions. Mình kết nối tư duy phân tích kinh doanh với kỹ thuật dữ liệu — thiết kế mô hình Star Schema, truy vấn SQL, viết hàm DAX và xây dựng dashboard Power BI giúp doanh nghiệp ra quyết định chính xác.',
      exploreWork: 'XEM DỰ ÁN',
      sourceCode: 'GitHub',
      linkedin: 'LinkedIn',
      location: 'TP. Hồ Chí Minh, Việt Nam // 10.7626° N, 106.6602° E',
      yearsBadge: 'UEH 2026',
    },

    impact: {
      eyebrow: 'Năng Lực & Dấu Ấn',
      title: 'Giá Trị & Dự Án Thực Tiễn',
      subtitle: 'Tổng hợp kết quả từ các dự án Business Intelligence, nghiên cứu thị trường định lượng và mô hình kinh doanh.',
      metrics: [
        { value: 100, suffix: '%', label: 'Mô hình hóa Star Schema', sub: 'Kiến trúc BI hoàn chỉnh trên AdventureWorks2025' },
        { value: 4, suffix: '+', label: 'Dự án Phân tích & Kinh doanh', sub: 'Power BI, Nghiên cứu PLS-SEM & Dự phóng tài chính' },
        { value: 4, suffix: '', label: 'Bộ công cụ Phân tích Cốt lõi', sub: 'SQL Server, Power BI (DAX), Excel & SmartPLS 4' },
        { value: 5, suffix: '', label: 'Trình độ Tiếng Trung HSK', sub: 'Song ngữ Anh – Việt & Tiếng Trung Trung-Cao cấp' },
      ],
      chartTitle: 'Hiệu quả Quy trình Báo cáo',
      chartBefore: 'Excel thủ công',
      chartAfter: 'SQL + Power BI',
    },

    techstack: {
      title: 'Năng Lực Cốt Lõi',
      card1Title: 'Phân Tích Nghiệp Vụ & Chiến Lược (BA)',
      card1Desc:
        'Chuyển hóa bài toán kinh doanh thành quy trình hệ thống (AS-IS / TO-BE), đặc tả yêu cầu và hệ thống chỉ số KPI. Có kinh nghiệm nghiên cứu thị trường, thiết kế mô hình kinh doanh và lập dự phóng tài chính.',
      card1Tags: ['Phân tích Nghiệp vụ', 'Thiết kế KPI', 'Mô hình Kinh doanh', 'Nghiên cứu Thị trường'],
      eduTitle: 'Học Vấn',
      eduDegree: 'Cử nhân Kinh tế',
      eduSchool: 'Đại học Kinh tế TP. Hồ Chí Minh (UEH)',
      gpaLabel: 'Tốt nghiệp 2026',
      dataTitle: 'Phân Tích Dữ Liệu & Business Intelligence',
      dataDesc:
        'Làm sạch và chuẩn bị dữ liệu trên SQL Server, mô hình hóa dữ liệu đa chiều (Star Schema), viết công thức DAX và phân tích định lượng đa biến trên SmartPLS 4, SPSS, AMOS.',
      radarTitle: 'Bản đồ Năng lực',
      radarAxes: ['SQL', 'Power BI / DAX', 'Excel', 'Business Analysis', 'Định lượng (PLS-SEM)', 'Data Modeling'],
      skills: [
        {
          name: 'SQL & Data Modeling',
          level: 'Thành thạo',
          desc: 'SQL Server Management Studio (SSMS): CTEs, Window Functions, JOIN đa bảng, làm sạch dữ liệu và thiết kế mô hình Star Schema.',
        },
        {
          name: 'Power BI & DAX',
          level: 'Thành thạo',
          desc: 'Xây dựng dashboard quản trị tương tác, các chỉ số DAX theo thời gian (YoY, MoM, Biên lợi nhuận gộp) và báo cáo phân rã đa chiều.',
        },
        {
          name: 'Excel & Phân tích Định lượng',
          level: 'Chuyên sâu',
          desc: 'Pivot Table, Power Query, lập mô hình dự phóng tài chính và phân tích cấu trúc tuyến tính (PLS-SEM) với SmartPLS 4, SPSS, AMOS.',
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
            'Tham gia nghiên cứu thị trường, phân tích đối thủ cạnh tranh và xây dựng báo cáo định vị sản phẩm cho giải pháp Integrated Healthcare Platform.',
            'Theo dõi, tổng hợp và đánh giá chỉ số hiệu quả chiến dịch tại các triển lãm công nghệ lớn như Tech4Life và Pharmedi.',
            'Phối hợp cùng đội ngũ phát triển sản phẩm để chuẩn hóa mẫu báo cáo và tổng hợp phản hồi người dùng thành các đề xuất cải tiến.',
          ],
        },
        {
          role: 'Trưởng nhóm Nghiên cứu & Thiết kế Mô hình Kinh doanh',
          company: 'Các dự án Học thuật & Khởi nghiệp tại UEH (The Loop, Minh Lạc, GIGO)',
          period: '2025 - 2026',
          keyStat: 'Ứng dụng Design Thinking, Mô hình PLS-SEM & Dự phóng Tài chính',
          highlights: [
            'Thiết kế khung nghiên cứu và chạy mô hình định lượng PLS-SEM (SmartPLS 4) phân tích hành vi tiêu dùng Gen Z cho nền tảng thời trang tuần hoàn The Loop.',
            'Xây dựng mô hình kinh doanh, quy trình vận hành dịch vụ và bảng dự phóng tài chính cho Trung tâm Chăm sóc & Phục hồi chức năng Ban ngày Minh Lạc và GIGO Smoothie.',
          ],
        },
      ],
    },

    dashboards: {
      title: 'Dashboard Power BI',
      subtitle: 'Các giải pháp trực quan hóa dữ liệu biến bảng tính thô thành góc nhìn kinh doanh rõ nét.',
      maskNote: 'Xây dựng trên bộ dữ liệu AdventureWorks2025 & dữ liệu doanh nghiệp mẫu',
      pageNote: 'Bấm để xem mã nguồn SQL, tài liệu DAX và mô hình dữ liệu trên GitHub.',
      items: [
        {
          company: 'Dự án Cá nhân (BI Portfolio)',
          title: 'Sales Performance BI Dashboard (AdventureWorks2025)',
          desc: 'Giải pháp phân tích hiệu quả kinh doanh toàn diện trên bộ dữ liệu AdventureWorks2025. Xây dựng mô hình Star Schema, viết các chỉ số DAX tăng trưởng và trực quan hóa doanh thu, biên lợi nhuận theo khu vực và danh mục sản phẩm.',
          tags: ['Power BI', 'DAX', 'Star Schema', 'SQL Server'],
          url: 'https://github.com/qdanba/Sales-Performance-BI-Dashboard',
        },
      ],
    },

    projects: {
      title: 'Dự Án Tiêu Biểu',
      all: 'Tất cả',
      techStackLabel: 'CÔNG CỤ & PHƯƠNG PHÁP',
      viewReport: 'Xem chi tiết',
      liveDemo: 'Mở liên kết',
      academicBadge: 'Dự án UEH',
      githubTitle: 'Hoạt động GitHub',
      githubSub: 'Biểu đồ đóng góp (qdanba)',
      categories: {
        'business-intelligence': 'Business Intelligence',
        'market-research': 'Nghiên cứu Thị trường',
        'business-analysis': 'Phân tích Kinh doanh',
      },
    },

    pagination: {
      prev: 'Trang trước',
      next: 'Trang sau',
      itemsPerPage: 'Hiển thị',
      of: 'trên',
    },

    certifications: {
      title: 'Chứng Chỉ & Năng Lực',
      skillsAcquired: 'Kỹ năng đạt được:',
      issued: 'Cấp ngày',
      grade: 'Kết quả',
      verify: 'Xác minh chứng chỉ',
      all: 'Tất cả',
      categories: {
        'data-analysis': 'Dữ liệu & Excel',
        'language': 'Ngoại ngữ',
      },
    },

    contact: {
      title: 'Kết Nối Với Tôi',
      subtitle: 'Sẵn sàng cho các cơ hội vị trí Business Analyst, Data Analyst và BI tại TP. Hồ Chí Minh.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      locationLabel: 'Địa điểm',
      locationValue: 'TP. Hồ Chí Minh, Việt Nam',
    },

    footer: {
      rights: 'Bảo lưu mọi quyền.',
    },
  },
};

export default translations;
