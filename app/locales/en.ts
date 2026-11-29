import type { Translation } from "./types";

const en: Translation = {
  home: {
    title: "LinkVerse",
    subtitle: "Link becomes knowledge",
    hero: {
      headlineLine1Before: "Bookmarks, made ",
      headlineLine1Highlight: "simpler",
      headlineLine2Before: "Links, made ",
      headlineLine2Highlight: "smarter",
      description:
        "Tags, notes, and smart recommendations. Go beyond basic favorites.",
      previewImageAlt: "App preview",
    },
    cta: {
      getStarted: "Get started",
    },
    features: {
      organizeTitle: "Organize and sort bookmarks",
      organizeDesc: "Use tags and categories to find what you need in seconds.",
      recommendationsTitle: "Surface what you use most",
      recommendationsDesc:
        "We suggest a personalized Top 5 based on how often you open links.",
      memoTitle: "Capture context with notes",
      memoDesc:
        "Save thoughts, summaries, and context alongside each link.",
    },
    audience: {
      sectionTitle: "Who is LinkVerse for?",
      developerTitle: "👩‍💻 Developers",
      developerDesc:
        "Keep docs and open-source links tagged and easy to revisit.",
      designerTitle: "🎨 Designers",
      designerDesc:
        "Collect references and jot down ideas right next to each link.",
      creatorTitle: "🧠 Creators & bloggers",
      creatorDesc:
        "Turn content ideas into bookmarks paired with quick notes.",
      studentTitle: "📚 Students",
      studentDesc:
        "Organize study materials as links plus notes to support review.",
    },
    howItWorks: {
      sectionTitle: "Three simple steps to begin",
      saveLinkTitle: "Save a link",
      saveLinkDesc: "Add any page you want to keep as a bookmark.",
      tagOrganizeTitle: "Tag and organize",
      tagOrganizeDesc:
        "Use your own tags so everything stays easy to find.",
      memoStepTitle: "Add a note",
      memoStepDesc:
        "Capture summaries or thoughts in a short note.",
    },
    finalCta: {
      title: "Ready to try it?",
      description:
        "Leave messy piles behind—experience a smarter way to manage bookmarks.",
    },
  },
  orbit: {
    meta: {
      title: "Jinu · LinkVerse",
      description:
        "Jinu operates LinkVerse — a platform that builds tools for people who live online. Bookmarks today, more to come.",
      ogDescription:
        "The home of services operated by LinkVerse — LinkVerse, NexLetter, Market Memory, and what's next.",
    },
    diagram: {
      ariaLabel: "LinkVerse orbit diagram",
      placeholder: "More to come",
    },
    hero: {
      badge: "INDEPENDENT BUILDER · LinkVerse OPERATOR",
      githubAriaLabel: "GitHub profile",
      githubLabel: "GitHub",
      blogAriaLabel: "Visit blog",
      blogLabel: "Blog",
      headlineBefore: "Hi, I'm ",
      headlineAfter: ".",
      introBeforeLink: "I run ",
      introAfterLink: " and build multiple services on top of it.",
      introSecondParagraph:
        "Each service operates independently, with the long-term goal of connecting them within one flow.",
      identityServicesLabel: "connected services",
    },
    manifesto: {
      sectionTitle: "HOW I BUILD",
      highlightKinds: "Knowledge, information, data, and context",
      paragraph1Suffix:
        " — we build services that organize and connect them more clearly.",
      paragraph2BeforeHighlight:
        "Built on LinkVerse, each service operates independently, while over the long term they expand into ",
      highlightEcosystem: "one ecosystem",
      paragraph2Suffix: ".",
      principle1Title: "Turn information into structure",
      principle1Body:
        "Scattered information, ideas, and data are shaped so they are easier to read and use.",
      principle2Title: "Services connect and scale",
      principle2Body:
        "Each product stands on its own, yet is designed to grow inside one connected flow over time.",
      principle3Title: "Start small, stay for the long run",
      principle3Body:
        "Even when small at first, clarity of identity and structure matters so the product can run for years.",
    },
    servicesSection: {
      kicker: "SERVICES IN ORBIT",
      title: "Services on LinkVerse's orbit.",
    },
    services: {
      linkVerse: {
        name: "LinkVerse",
        tagline: "A universe for your links.",
        description:
          "Add tags and notes to bookmarks and turn scattered links into your own knowledge. Long-term, it will grow into a platform that connects multiple services.",
      },
      nexLetter: {
        name: "NexLetter",
        tagline: "Newsletters, re-designed.",
        description:
          "An AI-powered reporting service that structures information for better delivery.",
      },
      marketMemory: {
        name: "Market Memory",
        tagline: "Market, remembered.",
        description:
          "Analyze the market, record judgments over time, and report on what's changed.",
      },
      moreComing: {
        name: "More services are joining the orbit",
        tagline: "More orbits, coming.",
        description:
          "LinkVerse keeps launching new services onto the orbit. What's next?",
      },
    },
    status: {
      live: "Live",
      beta: "Beta",
      "in-review": "In Review",
      planned: "Planned",
      soon: "Coming soon",
    },
    cardFooter: {
      stayTuned: "Coming soon",
      preparing: "In progress",
      openService: "Open service",
    },
    closing: {
      title: "Thanks for scanning.",
      body: "Thank you for your time. I'm glad I could briefly introduce LinkVerse and the services in its orbit. Have a great day — I hope we connect again soon.",
      blogHint: "The flow of ideas and experiments continues on the blog.",
      blogCta: "Read the blog",
    },
  },
  navigation: {
    en: "English",
    ja: "Japanese",
    ko: "Korean",
  },
  blog: {
    breadcrumb: {
      orbit: "Orbit",
      blog: "Blog",
      orbitAriaLabel: "Go to Orbit",
    },
    posts: {
      subtitle: "Record the flow of development and daily life, and the trajectory of thoughts.",
      categoryFilter: "Category",
      allCategories: "All",
      seriesFilter: "Series",
      allSeries: "All",
      categoryFilterAriaLabel: "Filter posts by category",
      filtersToolbarAriaLabel: "Filter and sort blog posts",
      filtersSectionTitle: "Filter & sort",
      filtersSectionSubtitle: "Choose category, time period, and order.",
      yearFilter: "Year",
      monthFilter: "Month",
      sortFilter: "Sort",
      allPeriod: "All",
      sortLatest: "Latest",
      sortOldest: "Oldest",
      metaLine: "{{author}} · {{date}}",
      privateLabel: "Private",
      privateTitle: "Private post",
      privateDescription: "This post is only visible to its author.",
      engagement: {
        sectionAriaLabel: "Likes and comments for this post",
        likeCount: "{{count}} likes",
        likeButton: "Like",
        commentsTitle: "Comments",
        noComments: "No comments yet.",
        guestNameLabel: "Display name",
        guestNamePlaceholder: "Nickname",
        commentLabel: "Comment",
        commentPlaceholder: "Write a comment…",
        submitComment: "Post comment",
        commentEmpty: "Please enter a comment.",
        guestNameRequired: "Please enter a display name.",
        errorGeneric: "Something went wrong. Please try again in a moment.",
        replyButton: "Reply",
        cancelReply: "Cancel reply",
        replyingToHint: "Replying to {{name}}",
      },
    },
    post: {
      backFabAriaLabel: "Back to blog posts",
    },
  },
  join: {
    heroTitle: "Smarter bookmark organizing",
    heroSubtitle: "Shall we begin?",
    heroDescription: "Turn your links into meaningful knowledge with tags and notes.",
    title: "Create an account",
    description: "Enter your details to create an account",
    name: "Name",
    email: "Email",
    password: "Password",
    passwordHint: "Must be at least 8 characters.",
    confirmPassword: "Confirm password",
    createAccount: "Create account",
    alreadyHave: "Already have an account?",
    signIn: "Sign in",
    marketing: "Sign up for marketing emails",
    terms: "I have read and agree to the",
    tos: "Terms of Service",
    and: "and",
    privacy: "Privacy Policy",
    accountCreated: "Account created!",
    verifyEmail: "Before you can sign in, please verify your email. You can close this tab.",
  },
  login: {
    title: "Sign into your account",
    description: "Please enter your details",
    email: "Email",
    emailPlaceholder: "e.g. nico@supaplate.com",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    forgotPassword: "Forgot your password?",
    loginButton: "Log in",
    emailNotConfirmedTitle: "Email not confirmed",
    emailNotConfirmedDesc: "Before signing in, please verify your email.",
    resendConfirmation: "Resend confirmation email",
    noAccount: "Don't have an account?",
    signUp: "Sign up",
  },
};

export default en;
