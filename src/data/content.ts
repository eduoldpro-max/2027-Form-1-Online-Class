export type Lang = 'zh' | 'en';
export type SubjectId = 'bm' | 'math' | 'english';

export const WHATSAPP_URL = 'https://wa.link/tmvex9';
export const WHATSAPP_NUMBER_DISPLAY = '012-4077603';
export const ORIGINAL_SITE_URL = 'https://sites.google.com/view/edu-old-pro?usp=sharing';

export const IMAGES = {
  hero: '/src/assets/images/hero_online_tuition_1798165460766.jpg',
  instructor: '/src/assets/images/instructor_portrait_1798165461957.jpg',
  math: '/src/assets/images/subject_math_edtech_1798165462017.jpg',
  english: '/src/assets/images/subject_english_writing_1798165462725.jpg',
} as const;

export interface SubjectItem {
  id: SubjectId;
  index: string;
  name: string;
  secondaryName: string;
  day: string;
  time: string;
  duration: string;
  summary: string;
  modules: { title: string; detail: string }[];
  image?: string;
  imageAlt?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  context?: string;
  role: string;
  dateOrTag: string;
  featured?: boolean;
}

export interface SiteContent {
  nav: {
    brand: string;
    links: { label: string; href: string }[];
    cta: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    earlyBirdNote: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    facts: { value: string; label: string }[];
  };
  instructor: {
    kicker: string;
    heading: string;
    intro: string;
    name: string;
    roleLine: string;
    credentials: { title: string; subtitle: string }[];
    bridgeHeading: string;
    bridgePoints: { index: string; title: string; desc: string }[];
    imageAlt: string;
  };
  curriculum: {
    kicker: string;
    heading: string;
    subheading: string;
    filterAll: string;
    bmSyllabusTitle: string;
    bmSyllabusSub: string;
    subjects: SubjectItem[];
  };
  testimonials: {
    kicker: string;
    heading: string;
    subtitle: string;
    ctaLabel: string;
    items: TestimonialItem[];
  };
  tuition: {
    kicker: string;
    heading: string;
    subheading: string;
    perSubjectLabel: string;
    selectTitle: string;
    earlyBirdToggleTitle: string;
    earlyBirdToggleSub: string;
    monthlyLabel: string;
    regFeeLabel: string;
    regFeeNote: string;
    waivedLabel: string;
    totalFirstMonthLabel: string;
    includedHeading: string;
    includedItems: string[];
    ctaHeading: string;
    ctaSubheading: string;
    ctaSummaryLabel: string;
    primaryWhatsappBtn: string;
    phoneLine: string;
    earlyBirdReminder: string;
  };
  faq: {
    kicker: string;
    heading: string;
    items: { q: string; a: string }[];
  };
  footer: {
    tagline: string;
    contactTitle: string;
    whatsappLabel: string;
    siteLinkLabel: string;
    navTitle: string;
    copyright: string;
  };
}

export const CONTENT: Record<Lang, SiteContent> = {
  zh: {
    nav: {
      brand: 'EduOldPro 精专教育',
      links: [
        { label: '导师介绍', href: '#instructor' },
        { label: '三大课程', href: '#curriculum' },
        { label: '好评反馈', href: '#testimonials' },
        { label: '学费报名', href: '#tuition' },
      ],
      cta: 'WhatsApp 报名',
    },
    hero: {
      kicker: '优质的教育，成功的基石 · 2027 Form 1 招生',
      title: '2027 Form 1 线上精专补习班',
      subtitle:
        '由教育系硕士、在读博士、前国中老师与补习学院院长（古来）、现任高教讲师 Michael Ong 亲自执教。在家就能上，20 人小班互动，提前帮华小生搭好跨越语言与思维的桥梁。',
      earlyBirdNote: '2027 年 1 月 1 日前报名，免付 RM20 一次性报名费',
      primaryCta: '立即 WhatsApp 报名咨询',
      secondaryCta: '查看三大课程',
      imageAlt: '学生在安静书桌前透过笔记本电脑参加实时线上补习课程',
      facts: [
        { value: 'RM60', label: '每科每月学费 · 三科全报 RM180' },
        { value: '15 人15 人', label: '小班制上限 · 实时互动教学' },
        { value: '1.5 小时', label: '每科每周 1 堂 · Google Meet 直播' },
        { value: 'BM · Math · EN', label: '涵盖初中三大关键核心主科' },
      ],
    },
    instructor: {
      kicker: '亲自执教导师',
      heading: '专业教育背景，懂华小生的跨阶痛点',
      intro:
        '升上国中 Form 1，最大挑战往往不是难度突然暴增，而是教学媒介语转换、答题结构要求升级，以及缺乏系统引导。Michael Ong 结合中学一线教学、学院管理与高等教育研究经验，陪学生平稳完成衔接。',
      name: 'Michael Ong',
      roleLine: '教育系硕士 · 在读博士 · 现任高教讲师',
      credentials: [
        { title: '教育系硕士 & 在读博士', subtitle: '以教育学研究与教学设计为基础规划课程' },
        { title: '前国中老师', subtitle: '熟悉中学课程标准、评分逻辑与学生常见盲点' },
        { title: '前补习学院院长（古来）', subtitle: '多年系统化班级管理与升学辅导实战经验' },
        { title: '现任高教讲师', subtitle: '结合教育科技与 Madeline Hunter 教学模式授课' },
      ],
      bridgeHeading: '专为华小生打造的衔接重点',
      bridgePoints: [
        {
          index: '01.',
          title: '语言与审题转化',
          desc: '逐步拆解马来文与英文阅读题干，告别死记硬背，建立准确理解能力。',
        },
        {
          index: '02.',
          title: '规范得分结构',
          desc: '明确掌握 KBAT、KOMSAS、Novel 与数学解题步骤的给分逻辑，答在重点上。',
        },
        {
          index: '03.',
          title: '重建学习自信',
          desc: '15 人小班直播让每位学生都能互动提问，在进入新环境前先稳住节奏。',
        },
      ],
      imageAlt: 'EduOldPro 精专教育主讲导师 Michael Ong 肖像',
    },
    curriculum: {
      kicker: '课程与时间表',
      heading: '每周一堂 · 精准突破三大主科',
      subheading:
        'Google Meet 实时直播（Live）· 每科每周 1 堂（1.5 小时）· 15 人小班制 · 附送电子笔记与练习',
      filterAll: '全部科目',
      bmSyllabusTitle: 'BM 得分结构速览',
      bmSyllabusSub: '针对华小升国中 Malay 衔接核心模块',
      subjects: [
        {
          id: 'bm',
          index: '01.',
          name: 'Bahasa Melayu 马来文',
          secondaryName: '周一黄金时段 · 精准拆解评分要求',
          day: '星期一',
          time: '8:30 PM – 10:00 PM',
          duration: '1.5 小时 / 堂',
          summary:
            '拆解 Pemahaman 答题技巧，系统训练造词造句、KBAT 思维表达、KOMSAS 与 Novel 得分结构。',
          modules: [
            { title: 'Pemahaman 阅读理解', detail: '拆解文章结构与精准找答案的答题技巧' },
            { title: '造词造句与语法基础', detail: '巩固词汇运用，减少中式思维直译失误' },
            { title: 'KBAT 高阶思维表达', detail: '建立有条理的观点句型与完整论据逻辑' },
            { title: 'KOMSAS 与 Novel', detail: '提前掌握文学题型框架与标准得分结构' },
          ],
        },
        {
          id: 'math',
          index: '02.',
          name: 'Mathematics 数学',
          secondaryName: '周二黄金时段 · 科技辅助清晰建模',
          day: '星期二',
          time: '8:30 PM – 10:00 PM',
          duration: '1.5 小时 / 堂',
          summary:
            '结合教育科技与 Madeline Hunter 教学模式，强化审题能力、概念理解与规范解题步骤。',
          modules: [
            { title: 'Madeline Hunter 教学流程', detail: '循序引导理解、示范、练习与即时检视' },
            { title: '教育科技可视化讲解', detail: '用图表与交互演示让抽象数学概念更直观' },
            { title: '规范解题步骤训练', detail: '养成严谨书写习惯，避免会做却丢步骤分' },
          ],
          image: IMAGES.math,
          imageAlt: '平板几何图表与网格笔记本展示数学概念教学',
        },
        {
          id: 'english',
          index: '03.',
          name: 'English 英文',
          secondaryName: '周三黄金时段 · 跨越写作与阅读瓶颈',
          day: '星期三',
          time: '8:30 PM – 10:00 PM',
          duration: '1.5 小时 / 堂',
          summary:
            '针对华小生盲点，逐步提升阅读理解速度、词汇应用与实用写作框架，建立语言自信。',
          modules: [
            { title: '阅读理解速度提升', detail: '掌握关键词定位与长文脉络梳理策略' },
            { title: '高频词汇与语境运用', detail: '从死背单词转向真实句型与表达积累' },
            { title: '实用写作框架', detail: '建立清晰的段落逻辑，下笔更有把握' },
          ],
          image: IMAGES.english,
          imageAlt: '精装英语读物、书写笔记与钢笔象征英文阅读与写作训练',
        },
      ],
    },
    testimonials: {
      kicker: '好评如潮',
      heading: '来自家长与学生的真实反馈',
      subtitle: '以下节录自过往课堂后家长与学生发送给 Michael Ong 老师的真实 WhatsApp 对话回馈。',
      ctaLabel: '立即 WhatsApp 预约席位',
      items: [
        {
          id: 'uec-a',
          quote: '“谢谢老师去年的教导，我的国文在统考中拿到了 A。”',
          context: '老师回复：“很高兴看到你的进步，继续加油！” · 学生：“谢谢老师”',
          role: '学生真实反馈',
          dateOrTag: '国文成绩突破',
          featured: true,
        },
        {
          id: 'parent-improve',
          quote: '“thank u for the lessons before … kids did improve”',
          context: '感谢老师此前的课程教导，孩子确实有进步。',
          role: '家长真实反馈',
          dateOrTag: '课后进步见证',
        },
        {
          id: 'clear-explain',
          quote: '“好的，你解释到很清楚。”',
          context: '27 Apr 2020 · WhatsApp 课后互动反馈',
          role: '学生真实反馈',
          dateOrTag: '讲解清晰',
        },
        {
          id: 'learn-fast',
          quote: '“你解释到明白，我才学习快。”',
          context: '老师回复：“谢谢 · 加油”',
          role: '学生真实反馈',
          dateOrTag: '理解吸收快',
        },
        {
          id: 'long-sentences',
          quote: '“我也很高兴我做到，谢谢老师。”',
          context: '课后老师鼓励：“很高兴看到你能够作出长的句子。”',
          role: '学生真实反馈',
          dateOrTag: '造句写作突破',
        },
      ],
    },
    tuition: {
      kicker: '透明学费与早鸟优惠',
      heading: '选修灵活，每科每月仅 RM60',
      subheading: '可单报一科，也可三科全报（RM180 / 月）。无论报读几科，一次性报名费 RM20 一律只收一次。',
      perSubjectLabel: 'RM60 / 科 / 月',
      selectTitle: '选择科目试算每月学费',
      earlyBirdToggleTitle: '于 2027 年 1 月 1 日前报名',
      earlyBirdToggleSub: '早鸟优惠：豁免 RM20 一次性报名费',
      monthlyLabel: '每月学费合计',
      regFeeLabel: '一次性报名费',
      regFeeNote: '无论报几科，仅收一次',
      waivedLabel: '已豁免',
      totalFirstMonthLabel: '首月预计费用',
      includedHeading: '每科课程均包含',
      includedItems: [
        '15 人小班制 Google Meet 实时直播互动',
        '每科每周 1 堂，每堂 1.5 小时精讲',
        '随堂电子笔记与课后练习题',
      ],
      ctaHeading: '立即锁定 2027 早鸟名额',
      ctaSubheading: '选好科目后，直接点击下方按钮透过 WhatsApp 联系我们完成报名。20 人小班额满即止。',
      ctaSummaryLabel: '目前试算选择',
      primaryWhatsappBtn: '立即 WhatsApp 报名',
      phoneLine: '或讯息 / 致电：012-4077603',
      earlyBirdReminder: '2027 年 1 月 1 日前报名，直接免付 RM20 报名费',
    },
    faq: {
      kicker: '常见问题',
      heading: '报读前家长最关心的事',
      items: [
        {
          q: '必须三科全部一起报读吗？',
          a: '不需要。课程采用灵活单报制度，您可以只报读 1 科（RM60/月）、任选 2 科（RM120/月），或三科全报（RM180/月）。',
        },
        {
          q: '一次性报名费 RM20 是按科目计算吗？',
          a: '不是。无论您报读 1 科、2 科还是 3 科，一次性报名费 RM20 一律只收一次。而且在 2027 年 1 月 1 日前报名，直接豁免这 RM20。',
        },
        {
          q: '线上课程通过什么平台进行？需要安装特别软件吗？',
          a: '所有课程皆通过 Google Meet 进行实时直播（Live）教学，手机、平板或电脑打开链接即可进入教室，同时附送电子笔记与练习。',
        },
        {
          q: '为什么限制 15 人小班制？',
          a: '小班制能确保导师 Michael Ong 在 1.5 小时的直播课中兼顾互动与跟进，学生遇到不懂的题型也能即时发问，而不是单向看录播。',
        },
        {
          q: '如何立即为孩子报名或咨询课程详情？',
          a: '请直接点击页面上的 WhatsApp 按钮，或讯息至 012-4077603，我们将第一时间回复您的报读询问与上课安排。',
        },
      ],
    },
    footer: {
      tagline: '优质的教育，成功的基石 · 2027 Form 1 线上精专补习班',
      contactTitle: '联络与报名',
      whatsappLabel: 'WhatsApp：012-4077603',
      siteLinkLabel: '查看官方原站',
      navTitle: '快速导航',
      copyright: '© 2026 EduOldPro 精专教育. 保留所有权利。',
    },
  },
  en: {
    nav: {
      brand: 'EduOldPro',
      links: [
        { label: 'Instructor', href: '#instructor' },
        { label: 'Curriculum', href: '#curriculum' },
        { label: 'Reviews', href: '#testimonials' },
        { label: 'Tuition', href: '#tuition' },
      ],
      cta: 'WhatsApp Us',
    },
    hero: {
      kicker: 'Quality Education, Cornerstone of Success · 2027 Form 1 Intake',
      title: '2027 Form 1 Online Tuition Programme',
      subtitle:
        'Personally taught by Michael Ong (Master of Education, PhD Candidate, Former SMK Teacher, Former Tuition Centre Principal in Kulai & Current Higher Education Lecturer). Live 20-student classes from home designed to help SJKC graduates bridge language and thinking gaps smoothly.',
      earlyBirdNote: 'Register before 1 January 2027 to waive the RM20 one-time registration fee',
      primaryCta: 'Enrol via WhatsApp',
      secondaryCta: 'View Subjects & Schedule',
      imageAlt: 'Student attending a live online tuition class at a quiet desk with a laptop',
      facts: [
        { value: 'RM60', label: 'Per subject / month · RM180 for all 3' },
        { value: '15 Max', label: 'Small live class for real interaction' },
        { value: '1.5 hrs', label: 'Weekly live session via Google Meet' },
        { value: 'BM · Math · EN', label: 'Three core secondary foundation subjects' },
      ],
    },
    instructor: {
      kicker: 'Lead Educator',
      heading: 'Proven classroom insight built for the SJKC-to-SMK transition',
      intro:
        'The hardest shift in Form 1 is rarely raw difficulty—it is adapting to new languages of instruction, stricter marking structures, and independent exam reasoning. Michael Ong brings real secondary school, centre leadership, and higher education experience to guide students steadily.',
      name: 'Michael Ong',
      roleLine: 'M.Ed · PhD Candidate · Higher Education Lecturer',
      credentials: [
        { title: 'Master of Education & PhD Candidate', subtitle: 'Curriculum grounded in education research and instructional design' },
        { title: 'Former SMK Teacher', subtitle: 'Deep familiarity with national syllabus standards and marking logic' },
        { title: 'Former Tuition Centre Principal (Kulai)', subtitle: 'Hands-on experience mentoring cohorts through school transitions' },
        { title: 'Current Higher Education Lecturer', subtitle: 'Integrates educational technology and the Madeline Hunter model' },
      ],
      bridgeHeading: 'Built around three core transition priorities',
      bridgePoints: [
        {
          index: '01.',
          title: 'Language & Question Decoding',
          desc: 'Break down Bahasa Melayu and English passages systematically instead of relying on rote translation.',
        },
        {
          index: '02.',
          title: 'Structured Scoring Habits',
          desc: 'Master marking expectations for KBAT, KOMSAS, Novel responses, and clear mathematical working steps.',
        },
        {
          index: '03.',
          title: 'Steady Academic Confidence',
          desc: 'Interactive 20-student live classes encourage questions early so students enter Form 1 prepared.',
        },
      ],
      imageAlt: 'Portrait of Michael Ong, lead instructor at EduOldPro',
    },
    curriculum: {
      kicker: 'Curriculum & Timetable',
      heading: 'One focused session per week for each core subject',
      subheading:
        'Live on Google Meet · 1.5 hours per subject weekly · 20-student cap · Digital notes & exercises included',
      filterAll: 'All Subjects',
      bmSyllabusTitle: 'BM Scoring Blueprint',
      bmSyllabusSub: 'Key transition pillars for SJKC graduates entering Form 1',
      subjects: [
        {
          id: 'bm',
          index: '01.',
          name: 'Bahasa Melayu',
          secondaryName: 'Monday Evening · Exam Technique & Structure',
          day: 'Monday',
          time: '8:30 PM – 10:00 PM',
          duration: '1.5 hrs / session',
          summary:
            'Break down Pemahaman techniques and systematically build sentence formation, KBAT expression, KOMSAS, and Novel scoring structure.',
          modules: [
            { title: 'Pemahaman Techniques', detail: 'Decode passages and locate accurate textual answers' },
            { title: 'Vocabulary & Sentence Building', detail: 'Strengthen grammar accuracy beyond literal translation' },
            { title: 'KBAT Critical Expression', detail: 'Structure clear opinions and well-supported points' },
            { title: 'KOMSAS & Novel', detail: 'Understand literature frameworks and marking rubrics' },
          ],
        },
        {
          id: 'math',
          index: '02.',
          name: 'Mathematics',
          secondaryName: 'Tuesday Evening · EdTech & Conceptual Clarity',
          day: 'Tuesday',
          time: '8:30 PM – 10:00 PM',
          duration: '1.5 hrs / session',
          summary:
            'Combines educational technology with the Madeline Hunter teaching model to strengthen question reading, concepts, and disciplined solution steps.',
          modules: [
            { title: 'Madeline Hunter Model', detail: 'Guided explanation, modeling, practice, and instant checks' },
            { title: 'EdTech Visual Demonstrations', detail: 'Make abstract Form 1 geometry and algebra intuitive' },
            { title: 'Disciplined Working Steps', detail: 'Prevent careless method-mark losses in structured exams' },
          ],
          image: IMAGES.math,
          imageAlt: 'Tablet displaying geometry diagrams beside a grid notebook and mechanical pencil',
        },
        {
          id: 'english',
          index: '03.',
          name: 'English',
          secondaryName: 'Wednesday Evening · Reading & Writing Fluency',
          day: 'Wednesday',
          time: '8:30 PM – 10:00 PM',
          duration: '1.5 hrs / session',
          summary:
            'Targets common SJKC transition gaps to accelerate reading comprehension, expand practical vocabulary, and build reliable writing frameworks.',
          modules: [
            { title: 'Reading Comprehension Pace', detail: 'Scan effectively and track main arguments quickly' },
            { title: 'Active Vocabulary Usage', detail: 'Move beyond memorized word lists into natural phrasing' },
            { title: 'Practical Writing Frameworks', detail: 'Organize clear paragraphs with stronger confidence' },
          ],
          image: IMAGES.english,
          imageAlt: 'Hardcover books beside an open ivory journal and brass fountain pen',
        },
      ],
    },
    testimonials: {
      kicker: 'Parent & Student Feedback',
      heading: 'Real WhatsApp messages from families we have taught',
      subtitle: 'All five quotes below are taken directly from actual parent and student messages shared with Michael Ong.',
      ctaLabel: 'Enrol via WhatsApp',
      items: [
        {
          id: 'uec-a',
          quote: '“Thank you for your guidance last year—I scored an A in Bahasa Melayu in the UEC exam.”',
          context: 'Original: “谢谢老师去年的教导 我的国文在统考中拿到了A”',
          role: 'Student Feedback',
          dateOrTag: 'Exam Result',
          featured: true,
        },
        {
          id: 'parent-improve',
          quote: '“thank u for the lessons before … kids did improve”',
          context: 'Direct parent message following tuition sessions.',
          role: 'Parent Feedback',
          dateOrTag: 'Measured Progress',
        },
        {
          id: 'clear-explain',
          quote: '“Your explanations are very clear.”',
          context: 'Original: “你解释到很清楚” · 27 Apr 2020',
          role: 'Student Feedback',
          dateOrTag: 'Clear Teaching',
        },
        {
          id: 'learn-fast',
          quote: '“Because you explain until I truly understand, I learn quickly.”',
          context: 'Original: “你解释到明白，我才学习快”',
          role: 'Student Feedback',
          dateOrTag: 'Fast Comprehension',
        },
        {
          id: 'long-sentences',
          quote: '“I am also very happy I managed to do it—thank you, teacher.”',
          context: 'After Michael praised: “Glad to see you can construct longer sentences.”',
          role: 'Student Feedback',
          dateOrTag: 'Writing Milestone',
        },
      ],
    },
    tuition: {
      kicker: 'Transparent Tuition & Early Bird',
      heading: 'Flexible enrolment at RM60 per subject each month',
      subheading: 'Enrol in a single subject or take all three (RM180 / month). The RM20 registration fee is charged only once regardless of subjects taken.',
      perSubjectLabel: 'RM60 / subject / month',
      selectTitle: 'Select subjects to calculate monthly tuition',
      earlyBirdToggleTitle: 'Enrolling before 1 January 2027',
      earlyBirdToggleSub: 'Early-bird offer: RM20 one-time registration fee waived',
      monthlyLabel: 'Monthly tuition',
      regFeeLabel: 'One-time registration fee',
      regFeeNote: 'Charged once regardless of subjects',
      waivedLabel: 'Waived',
      totalFirstMonthLabel: 'Estimated first month',
      includedHeading: 'Included with every subject',
      includedItems: [
        'Small live Google Meet class capped at 15 students',
        '1 focused 1.5-hour live lesson per subject weekly',
        'Digital notes and structured practice sheets',
      ],
      ctaHeading: 'Lock in your 2027 early-bird seat',
      ctaSubheading: 'Pick your preferred subjects, then message us directly on WhatsApp to confirm registration. Each class is capped at 15 students.',
      ctaSummaryLabel: 'Selected plan',
      primaryWhatsappBtn: 'Message on WhatsApp',
      phoneLine: 'Or message / call: 012-4077603',
      earlyBirdReminder: 'Register before 1 January 2027 to waive the RM20 registration fee',
    },
    faq: {
      kicker: 'FAQ',
      heading: 'Common questions from parents',
      items: [
        {
          q: 'Do students have to enrol in all three subjects?',
          a: 'No. Enrolment is flexible—choose 1 subject (RM60/month), 2 subjects (RM120/month), or all 3 subjects (RM180/month).',
        },
        {
          q: 'Is the RM20 registration fee charged per subject?',
          a: 'No. Whether you enrol in one subject or all three, the one-time RM20 registration fee is charged only once. Register before 1 January 2027 to have it waived completely.',
        },
        {
          q: 'Which platform is used for the online classes?',
          a: 'All classes are conducted live on Google Meet. Students can join from a laptop, tablet, or phone, and receive digital notes and practice exercises.',
        },
        {
          q: 'Why keep each class capped at 15 students?',
          a: 'A 20-student cap keeps live sessions interactive so Michael Ong can check understanding and address student questions during the 1.5-hour lesson.',
        },
        {
          q: 'How do I enrol or ask about the class?',
          a: 'Click any WhatsApp button on this page or message 012-4077603 directly and our team will assist with your registration.',
        },
      ],
    },
    footer: {
      tagline: 'Quality Education, Cornerstone of Success · 2027 Form 1 Online Tuition',
      contactTitle: 'Contact & Enrolment',
      whatsappLabel: 'WhatsApp: 012-4077603',
      siteLinkLabel: 'Visit original Google Site',
      navTitle: 'Quick Links',
      copyright: '© 2026 EduOldPro. All rights reserved.',
    },
  },
};
