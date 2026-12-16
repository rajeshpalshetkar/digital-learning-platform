window.DLA_COURSES_DATA = window.DLA_COURSES_DATA || {};

(function () {
  const parts = [
    {
      id: 1,
      code: 'PART 01',
      range: 'CHAPTERS 01–06',
      title: 'Google News ची ओळख',
      description: 'Google News, Search, Discover आणि बातम्या शोधण्याची प्रक्रिया.',
      chapters: [
        { num: 1, title: 'Google News म्हणजे काय आणि ते कसे काम करते?', minutes: 6, focus: 'Google News प्लॅटफॉर्मची रचना, Publisher Center आणि अल्गोरिदमचे मूलभूत तत्त्व' },
        { num: 2, title: 'Google Search, Google News आणि Google Discover मधील फरक', minutes: 7, focus: 'तीनही प्लॅटफॉर्मवरील ट्रॅफिक स्रोत, रँकिंग सिग्नल्स आणि वाचक वर्तन' },
        { num: 3, title: 'वाचक बातम्या कशा शोधतात? Search Intent आणि Breaking News', minutes: 6, focus: 'ताज्या घडामोडी, माहितीपूर्ण शोध आणि स्थानिक बातम्यांचे पॅटर्न' },
        { num: 4, title: 'Google News अल्गोरिदम: ताजेपणा, विश्वासार्हता आणि प्रासंगिकता', minutes: 8, focus: 'Freshness, Authority, E-E-A-T आणि स्थानिक संदर्भ यांचे संतुलन' },
        { num: 5, title: 'मराठी आणि प्रादेशिक डिजिटल पत्रकारितेतील संधी', minutes: 5, focus: 'मराठी वाचकांची वाढती संख्या, स्थानिक विषय आणि डिजिटल न्यूज मॉडेल' },
        { num: 6, title: 'संपूर्ण कोर्स रोडमॅप: तांत्रिक आणि संपादकीय तयारी', minutes: 5, focus: 'वेबसाइट सेटअपपासून Audit पर्यंतची टप्प्याटप्प्याने अंमलबजावणी योजना' }
      ]
    },
    {
      id: 2,
      code: 'PART 02',
      range: 'CHAPTERS 07–13',
      title: 'वेबसाइटची प्राथमिक तयारी',
      description: 'Domain, Hosting, Website Structure, HTTPS आणि Performance.',
      chapters: [
        { num: 7, title: 'न्यूज वेबसाइटसाठी योग्य Domain Name निवडण्याची तत्त्वे', minutes: 6, focus: 'ब्रँड ओळख, उच्चार सुलभता, विश्वासार्ह TLD आणि जुना इतिहास तपासणी' },
        { num: 8, title: 'Hosting, Server Speed आणि Traffic Spike हाताळणी', minutes: 8, focus: 'Uptime, TTFB, CDN, Caching आणि Breaking News दरम्यान सर्व्हर स्थिरता' },
        { num: 9, title: 'न्यूज पोर्टलसाठी स्पष्ट Website Architecture आणि Navigation', minutes: 7, focus: 'श्रेणी रचना, Breadcrumbs, URL पदानुक्रम आणि वापरकर्ता अनुभव' },
        { num: 10, title: 'HTTPS, SSL प्रमाणपत्र आणि सुरक्षित कनेक्शन सेटअप', minutes: 5, focus: 'SSL अंमलबजावणी, Mixed Content त्रुटी टाळणे आणि HSTS' },
        { num: 11, title: 'Mobile-First Design आणि Responsive वाचन अनुभव', minutes: 7, focus: 'मोबाईल स्क्रीन वाचनक्षमता, Touch Targets आणि जाहिरात अंतर' },
        { num: 12, title: 'Core Web Vitals: LCP, INP आणि CLS सुधारणा', minutes: 9, focus: 'Image Optimization, Font Loading, Layout Shift नियंत्रण आणि वेग चाचणी' },
        { num: 13, title: 'URL रचना: स्वच्छ, कायमस्वरूपी आणि SEO-अनुकूल लिंक्स', minutes: 6, focus: 'मराठी/इंग्रजी Slugs, तारीख नियम आणि अनावश्यक पॅरामीटर्स टाळणे' }
      ]
    },
    {
      id: 3,
      code: 'PART 03',
      range: 'CHAPTERS 14–22',
      title: 'Google News पात्रता आणि Editorial Standards',
      description: 'Content Policies, Editorial Transparency, Fact Checking आणि AI नियम.',
      chapters: [
        { num: 14, title: 'Google News Content Policies: मुख्य नियम आणि मर्यादा', minutes: 8, focus: 'प्रतिबंधित मजकूर, कॉपीराइट, द्वेषपूर्ण मजकूर आणि सुरक्षा धोरणे' },
        { num: 15, title: 'Editorial Transparency: About Us, Contact आणि Masthead', minutes: 6, focus: 'संपादकीय मंडळ, पत्ता, संपर्क तपशील आणि मालकी पारदर्शकता' },
        { num: 16, title: 'Author Bio, Byline आणि पत्रकार ओळख निर्मिती', minutes: 6, focus: 'लेखक पृष्ठे, अनुभव, सामाजिक दुवे आणि E-E-A-T विश्वासार्हता' },
        { num: 17, title: 'Corrections Policy, Ethics आणि Editorial Guidelines पृष्ठे', minutes: 7, focus: 'चूक दुरुस्ती प्रक्रिया, संपादकीय स्वातंत्र्य आणि मानक दस्तऐवज' },
        { num: 18, title: 'Original Reporting बनाम Rewritten / Aggregated बातम्या', minutes: 7, focus: 'मूळ बातमीदारीचे महत्त्व, स्रोत श्रेय आणि डुप्लिकेट मजकूर टाळणे' },
        { num: 19, title: 'Fact Checking तत्त्वे आणि चुकीची माहिती रोखणे', minutes: 8, focus: 'प्राथमिक स्रोत पडताळणी, ClaimReview वापर आणि विश्वासार्ह पुरावे' },
        { num: 20, title: 'Google ची AI Content आणि Spam धोरणे', minutes: 8, focus: 'Scaled Content Abuse, उपयुक्तता निकष आणि मानवी संपादन आवश्यक का' },
        { num: 21, title: 'Sponsored Content, जाहिराती आणि Editorial वेगळेपणा', minutes: 6, focus: 'Sponsored लेबल्स, rel="sponsored" आणि वाचक विश्वास जपणे' },
        { num: 22, title: 'Google Publisher Center: ओळख, स्थिती आणि सध्याची भूमिका', minutes: 7, focus: 'स्वयंचलित समावेशन प्रणाली, लोगो सेटिंग्ज आणि ब्रँड सादरीकरण' }
      ]
    },
    {
      id: 4,
      code: 'PART 04',
      range: 'CHAPTERS 23–33',
      title: 'Technical SEO',
      description: 'Canonical, Robots, XML Sitemap, Crawling, Indexing आणि Redirects.',
      chapters: [
        { num: 23, title: 'Search Engine Crawling आणि Indexing कसे चालते?', minutes: 7, focus: 'Googlebot News, Crawl Budget आणि जलद इंडेक्सिंग यंत्रणा' },
        { num: 24, title: 'Robots.txt फाईल: योग्य नियम आणि सामान्य चुका', minutes: 7, focus: 'Allow/Disallow नियम, Sitemap संदर्भ आणि CSS/JS ब्लॉक न करणे' },
        { num: 25, title: 'Meta Robots आणि X-Robots-Tag नियंत्रणे', minutes: 6, focus: 'index/noindex, follow/nofollow आणि max-image-preview:large' },
        { num: 26, title: 'Canonical Tags: Duplicate Content समस्या सोडवणे', minutes: 8, focus: 'Self-referencing canonical, पॅरामीटर URLs आणि Syndication नियम' },
        { num: 27, title: 'Standard XML Sitemap रचना आणि सर्वोत्तम पद्धती', minutes: 7, focus: 'lastmod, स्वच्छ URL संच आणि श्रेणीबद्ध इंडेक्सिंग' },
        { num: 28, title: 'Google News Sitemap: नियम, मर्यादा आणि XML फॉरमॅट', minutes: 9, focus: '48 तासांचा नियम, news:publication, publication_date आणि शीर्षक टॅग' },
        { num: 29, title: 'HTTP Status Codes: 200, 301, 302, 404 आणि 410', minutes: 7, focus: 'ब्रेकिंग बातम्यांचे Redirects, तुटलेल्या लिंक्स आणि सर्व्हर प्रतिसाद' },
        { num: 30, title: 'Internal Linking आणि Topic Clusters रचना', minutes: 6, focus: 'संबंधित बातम्यांचे दुवे, Anchor Text आणि श्रेणी मजबुती' },
        { num: 31, title: 'Pagination, Tag Pages आणि Crawl Bloat नियंत्रण', minutes: 7, focus: 'अनावश्यक टॅग पाने टाळणे आणि दर्जेदार संग्रह पृष्ठे ठेवणे' },
        { num: 32, title: 'RSS Feeds आणि PubSubHubbub / WebSub वापर', minutes: 6, focus: 'रिअल-टाइम अपडेट्स, पूर्ण मजकूर बनाम सारांश फीड नियम' },
        { num: 33, title: 'Log File आणि Technical SEO समस्यानिवारण', minutes: 8, focus: 'Crawl त्रुटी शोधणे, Soft 404 टाळणे आणि Server Response तपासणी' }
      ]
    },
    {
      id: 5,
      code: 'PART 05',
      range: 'CHAPTERS 34–42',
      title: 'Structured Data आणि Schema',
      description: 'NewsArticle, Organization, Author, JSON-LD आणि Validation.',
      chapters: [
        { num: 34, title: 'Structured Data आणि JSON-LD म्हणजे काय?', minutes: 6, focus: 'मशीन-वाचनीय डेटा, Rich Results आणि Google News मधील भूमिका' },
        { num: 35, title: 'NewsArticle Schema: सर्व आवश्यक आणि शिफारस केलेले गुणधर्म', minutes: 9, focus: 'headline, datePublished, dateModified, image आणि articleBody' },
        { num: 36, title: 'NewsMediaOrganization आणि Publisher Schema', minutes: 7, focus: 'संस्थेचे नाव, लोगो नियम, संपर्क आणि सामाजिक प्रोफाइल दुवे' },
        { num: 37, title: 'Author (Person) Schema आणि लेखक पडताळणी', minutes: 6, focus: 'name, url, sameAs आणि अचूक पत्रकार ओळख जोडणे' },
        { num: 38, title: 'BreadcrumbList आणि SiteNavigation Schema', minutes: 5, focus: 'श्रेणी मार्ग स्पष्ट करणे आणि Search Snippets सुधारणे' },
        { num: 39, title: 'LiveBlogPosting Schema: थेट बातम्यांच्या कव्हरेजसाठी', minutes: 7, focus: 'Live Update टाइमस्टॅम्प, liveBlogUpdate आणि मोठे इव्हेंट कव्हरेज' },
        { num: 40, title: 'VideoObject आणि ImageObject Schema सेटअप', minutes: 6, focus: 'व्हिडिओ बातम्या, थंबनेल परिमाण आणि उच्च-गुणवत्ता मेटाडेटा' },
        { num: 41, title: 'Paywalled आणि Subscription मजकुरासाठी Schema', minutes: 5, focus: 'isAccessibleForFree आणि cssSelector योग्य पद्धतीने वापरणे' },
        { num: 42, title: 'Schema Validation: Rich Results Test आणि Schema Validator', minutes: 7, focus: 'JSON-LD त्रुटी तपासणे, चेतावण्या सोडवणे आणि नियमित ऑडिट' }
      ]
    },
    {
      id: 6,
      code: 'PART 06',
      range: 'CHAPTERS 43–52',
      title: 'बातमी लेखन आणि SEO',
      description: 'Headline, Content Structure, Keywords, Images आणि Multilingual SEO.',
      chapters: [
        { num: 43, title: 'प्रभावी बातमी Headline लेखन: स्पष्टता बनाम Clickbait', minutes: 7, focus: 'अचूक मथळे, H1 बनाम Meta Title आणि वाचक विश्वास' },
        { num: 44, title: 'Inverted Pyramid पद्धती आणि बातमीची सुसंगत रचना', minutes: 6, focus: 'पहिल्या परिच्छेदात 5W1H, उपशीर्षके आणि वाचन प्रवाह' },
        { num: 45, title: 'बातम्यांसाठी Keyword Research आणि Entity SEO', minutes: 8, focus: 'Google Trends, व्यक्ती/ठिकाण नावे आणि संदर्भ स्पष्टता' },
        { num: 46, title: 'Date Published आणि Date Modified अचूकपणे वापरणे', minutes: 6, focus: 'टाइमझोन (+05:30 IST), अद्ययावत कारण आणि कृत्रिम बदल टाळणे' },
        { num: 47, title: 'Featured Image: आकार, गुणोत्तर (16:9), Alt Text आणि Copyright', minutes: 7, focus: 'किमान 1200px रुंदी, स्वच्छ फोटो आणि परवाना नियम' },
        { num: 48, title: 'Meta Description, Open Graph आणि Social Sharing Tags', minutes: 6, focus: 'WhatsApp, X आणि Facebook प्रीव्ह्यू ऑप्टिमायझेशन' },
        { num: 49, title: 'Multilingual आणि मराठी युनिकोड News SEO', minutes: 7, focus: 'Devanagari शोध सवयी, hreflang, आणि भाषिक शुद्धता' },
        { num: 50, title: 'Local News SEO: शहर, तालुका आणि जिल्हास्तरीय बातम्या', minutes: 6, focus: 'स्थानिक कीवर्ड्स, प्रादेशिक श्रेण्या आणि स्थानिक वाचक जोडणी' },
        { num: 51, title: 'Evergreen Explainers आणि Developing Story हाताळणी', minutes: 7, focus: 'मोठ्या घडामोडींचे नियमित अपडेट आणि संदर्भ लेख जोडणे' },
        { num: 52, title: 'बातमी प्रकाशनपूर्व संपादकीय आणि SEO तपासणी सूची', minutes: 5, focus: 'प्रत्येक बातमी प्रकाशित करण्यापूर्वी 10-मुद्द्यांची अंतिम तपासणी' }
      ]
    },
    {
      id: 7,
      code: 'PART 07',
      range: 'CHAPTERS 53–60',
      title: 'WordPress Implementation',
      description: 'Theme, SEO Plugins, Schema, Sitemap आणि Performance.',
      chapters: [
        { num: 53, title: 'WordPress न्यूज वेबसाइटसाठी हलकी आणि वेगवान Theme निवड', minutes: 7, focus: 'स्वच्छ HTML संरचना, अनावश्यक स्क्रिप्ट्स टाळणे आणि मोबाईल वेग' },
        { num: 54, title: 'आवश्यक WordPress Plugins निवड (कमी आणि सुरक्षित)', minutes: 6, focus: 'SEO, Caching, Security आणि इमेज ऑप्टिमायझेशन प्लगिन्स' },
        { num: 55, title: 'Yoast SEO / Rank Math मध्ये News SEO कॉन्फिगरेशन', minutes: 9, focus: 'News Sitemap, Title Templates आणि Schema सेटिंग्ज' },
        { num: 56, title: 'WordPress मधील Category, Tag आणि Permalink सेटअप', minutes: 6, focus: 'Post Name संरचना, Primary Category आणि Tag चाप' },
        { num: 57, title: 'NewsArticle Schema आणि Author Box WordPress मध्ये जोडणे', minutes: 7, focus: 'स्वयंचलित JSON-LD तपासणी आणि लेखक प्रोफाइल बॉक्स' },
        { num: 58, title: 'Caching, WebP Images आणि CDN (Cloudflare) सेटअप', minutes: 8, focus: 'Page Cache, Browser Cache आणि इमेज कॉम्प्रेशन' },
        { num: 59, title: 'WordPress सुरक्षा, Backup आणि Database स्वच्छता', minutes: 6, focus: '2FA, ऑटो-बॅकअप, Revision मर्यादा आणि प्लगइन अपडेट्स' },
        { num: 60, title: 'Plugin Conflicts शोधणे आणि Staging वर चाचणी करणे', minutes: 6, focus: 'सुरक्षित बदल प्रक्रिया आणि अद्यतनापूर्वी तपासणी' }
      ]
    },
    {
      id: 8,
      code: 'PART 08',
      range: 'CHAPTERS 61–68',
      title: 'Google Search Console',
      description: 'Verification, Sitemap Submission, URL Inspection आणि Reports.',
      chapters: [
        { num: 61, title: 'Google Search Console वर Domain Property Verify करणे', minutes: 6, focus: 'DNS TXT रेकॉर्ड पडताळणी आणि संपूर्ण डोमेन कव्हरेज' },
        { num: 62, title: 'XML आणि News Sitemap सबमिट करणे व स्थिती तपासणे', minutes: 6, focus: 'Submitted vs Discovered URLs आणि Sitemap त्रुटी निवारण' },
        { num: 63, title: 'URL Inspection Tool: थेट इंडेक्सिंग आणि रेंडरिंग तपासणी', minutes: 7, focus: 'Live URL Test, Mobile Rendering आणि Request Indexing' },
        { num: 64, title: 'Performance Report: Search, News आणि Discover फिल्टर्स', minutes: 8, focus: 'Clicks, Impressions, CTR आणि Position विश्लेषण' },
        { num: 65, title: 'Page Indexing (Coverage) अहवाल आणि त्रुटी सोडवणे', minutes: 8, focus: 'Crawled - currently not indexed, Duplicate आणि Redirect त्रुटी' },
        { num: 66, title: 'Core Web Vitals आणि HTTPS अहवाल वाचन', minutes: 6, focus: 'मोबाईल आणि डेस्कटॉपवरील वास्तविक वापरकर्ता वेग डेटा' },
        { num: 67, title: 'Manual Actions आणि Security Issues तपासणी', minutes: 6, focus: 'दंडात्मक कारवाई टाळणे आणि पुनरावलोकन विनंती प्रक्रिया' },
        { num: 68, title: 'आठवड्याचे Search Console मॉनिटरिंग रूटीन', minutes: 5, focus: 'नियमित अहवाल तपासणी आणि डेटा-आधारित संपादकीय निर्णय' }
      ]
    },
    {
      id: 9,
      code: 'PART 09',
      range: 'CHAPTERS 69–74',
      title: 'Google Discover आणि Top Stories',
      description: 'Discover Optimization, Images, Breaking News आणि Engagement.',
      chapters: [
        { num: 69, title: 'Google Discover म्हणजे काय आणि त्यात बातम्या कशा दिसतात?', minutes: 7, focus: 'Interest Graph, वापरकर्ता आवडी आणि शोध-विरहित ट्रॅफिक' },
        { num: 70, title: 'Discover साठी 1200px+ High-Resolution Images नियम', minutes: 7, focus: 'max-image-preview:large टॅग, फोटो फ्रेमिंग आणि लोगो टाळणे' },
        { num: 71, title: 'Top Stories Carousel मध्ये स्थान मिळवण्याची रणनीती', minutes: 8, focus: 'वेगवान प्रकाशन, स्पष्ट विषय, अचूक Schema आणि अधिकार' },
        { num: 72, title: 'Breaking News दरम्यान अद्ययावत राहण्याची कार्यपद्धती', minutes: 6, focus: 'माहितीची भर घालणे, टाइमस्टॅम्प अद्यतन आणि थेट कव्हरेज' },
        { num: 73, title: 'User Engagement, CTR आणि वाचक विश्वास जपणे', minutes: 6, focus: 'अतिशयोक्ती टाळणे, कमी Bounce Rate आणि सखोल वाचन' },
        { num: 74, title: 'Discover ट्रॅफिकमधील चढ-उतार समजून घेणे', minutes: 6, focus: 'Core Updates चा परिणाम आणि स्थिर वाचकवर्ग उभारणी' }
      ]
    },
    {
      id: 10,
      code: 'PART 10',
      range: 'CHAPTERS 75–82',
      title: 'News Automation आणि AI',
      description: 'AI Writing, Metadata, Auto Publishing आणि Editorial Review.',
      chapters: [
        { num: 75, title: 'न्यूजरूममध्ये AI चा जबाबदार आणि नैतिक वापर', minutes: 7, focus: 'सहाय्यक साधन म्हणून AI आणि पत्रकाराची अंतिम जबाबदारी' },
        { num: 76, title: 'बातम्यांचे मसुदे, सारांश आणि भाषांतरासाठी AI Prompts', minutes: 8, focus: 'तथ्य-आधारित ड्राफ्टिंग, मराठी भाषा शुद्धता आणि संदर्भ जपणे' },
        { num: 77, title: 'AI च्या मदतीने Headlines, Meta Tags आणि Schema मसुदे', minutes: 6, focus: 'अचूक कीवर्ड्स, विविध शीर्षक पर्याय आणि JSON-LD तपासणी' },
        { num: 78, title: 'Auto Publishing आणि RSS/API Workflow डिझाइन', minutes: 7, focus: 'Draft-first ऑटोमेशन आणि थेट प्रकाशनातील धोके टाळणे' },
        { num: 79, title: 'Human-in-the-Loop: अनिवार्य संपादकीय तपासणी टप्पा', minutes: 7, focus: 'तथ्य पडताळणी, नाव/आकडे तपासणी आणि मानवी पडताळणी' },
        { num: 80, title: 'AI मुळे होणाऱ्या Hallucinations आणि चुकीच्या बातम्या टाळणे', minutes: 7, focus: 'स्रोत पडताळणी, कोट्स तपासणी आणि संपादकीय नियंत्रण' },
        { num: 81, title: 'वाचकांसाठी AI Disclosure आणि पारदर्शकता नियम', minutes: 5, focus: 'AI सहाय्यित मजकुराची माहिती देण्याची योग्य पद्धत' },
        { num: 82, title: 'सुरक्षित आणि कार्यक्षम मॉडर्न न्यूजरूम वर्कफ्लो', minutes: 6, focus: 'वेग, अचूकता आणि धोरण पालन यांचा सुवर्णमध्य' }
      ]
    },
    {
      id: 11,
      code: 'PART 11',
      range: 'CHAPTERS 83–90',
      title: 'प्रत्यक्ष प्रकल्प',
      description: 'Google News Setup पासून संपूर्ण Technical Audit पर्यंत.',
      chapters: [
        { num: 83, title: 'प्रकल्प टप्पा १: नवीन किंवा विद्यमान न्यूज वेबसाइटची रचना', minutes: 8, focus: 'श्रेण्या, मुख्य पृष्ठे आणि मूलभूत वेग सेटअप करणे' },
        { num: 84, title: 'प्रकल्प टप्पा २: Editorial Transparency आणि Policy पृष्ठे तयार करणे', minutes: 7, focus: 'About, Contact, Ethics, Corrections आणि Author पाने कार्यान्वित करणे' },
        { num: 85, title: 'प्रकल्प टप्पा ३: Robots.txt, Canonical आणि News Sitemap अंमलबजावणी', minutes: 9, focus: 'सर्व तांत्रिक फाइल्स तयार करून थेट सर्व्हरवर तपासणे' },
        { num: 86, title: 'प्रकल्प टप्पा ४: NewsArticle आणि Organization Schema जोडणे', minutes: 8, focus: 'JSON-LD कोड लागू करणे आणि Rich Results Test पास करणे' },
        { num: 87, title: 'प्रकल्प टप्पा ५: नमुना मराठी बातमी SEO नियमांनुसार प्रकाशित करणे', minutes: 8, focus: 'Headline, 1200px इमेज, Byline आणि Internal Links सह प्रकाशन' },
        { num: 88, title: 'प्रकल्प टप्पा ६: Search Console व Publisher Center जोडणी', minutes: 7, focus: 'Verification, Sitemap सबमिशन आणि URL Inspection पूर्ण करणे' },
        { num: 89, title: 'प्रकल्प टप्पा ७: संपूर्ण वेबसाइटचे 50-मुद्द्यांचे Technical Audit', minutes: 10, focus: 'Crawl, Speed, Schema, Mobile आणि Policy त्रुटी शोधणे व दुरुस्त करणे' },
        { num: 90, title: 'प्रकल्प टप्पा ८: अंतिम Launch Checklist आणि पुढील वाटचाल', minutes: 7, focus: 'नियमित प्रकाशन वेळापत्रक, वाढीची रणनीती आणि सतत सुधारणा' }
      ]
    }
  ];

  function buildChapterContent(part, ch) {
    const numStr = String(ch.num).padStart(2, '0');
    return {
      num: ch.num,
      id: `ch-${numStr}`,
      partId: part.id,
      partCode: part.code,
      partTitle: part.title,
      title: ch.title,
      minutes: ch.minutes,
      focus: ch.focus,
      summary: `हा धडा "${part.title}" (${part.code}) मधील प्रकरण ${numStr} आहे. या प्रकरणात आपण "${ch.focus}" या विषयावर सखोल आणि व्यावहारिक मार्गदर्शन पाहणार आहोत.`,
      sections: [
        {
          heading: '१. मुख्य संकल्पना आणि पार्श्वभूमी',
          paragraphs: [
            `${ch.title} समजून घेताना सर्वप्रथम Google News आणि Search प्रणाली बातमीच्या गुणवत्तेचे व तांत्रिक अचूकतेचे मूल्यांकन कसे करते हे पाहणे आवश्यक आहे. ${ch.focus} हा भाग डिजिटल न्यूज प्रकाशनामध्ये विश्वासार्हता आणि सातत्यपूर्ण वाचकसंख्या मिळवण्यासाठी अत्यंत महत्त्वाचा मानला जातो.`,
            `मराठी आणि भारतीय प्रादेशिक न्यूज पोर्टल्समध्ये अनेकदा संपादकीय मजकूर चांगला असतो, परंतु तांत्रिक संरचना किंवा धोरणात्मक स्पष्टता नसल्याने बातम्या Top Stories किंवा Discover पर्यंत पोहोचत नाहीत. योग्य नियोजनामुळे प्रत्येक बातमी योग्य वाचकांपर्यंत वेगाने पोहोचते.`
          ]
        },
        {
          heading: '२. व्यावहारिक अंमलबजावणी पद्धती',
          paragraphs: [
            `प्रत्यक्ष वेबसाइटवर काम करताना ${part.description} या तत्त्वांशी सुसंगत रचना ठेवणे गरजेचे असते. कोणत्याही बदलापूर्वी विद्यमान URL रचना, मेटाडेटा आणि मोबाईल वाचन अनुभव तपासून घ्यावा.`,
            `संपादकीय टीम आणि तांत्रिक टीम यांच्यात समन्वय ठेवण्यासाठी प्रत्येक टप्प्यावर प्रमाणित तपासणी यादी (Standard Operating Procedure) वापरणे फायदेशीर ठरते. त्यामुळे प्रकाशनाचा वेग कायम राहून तांत्रिक चुका टळतात.`
          ]
        },
        {
          heading: '३. टाळावयाच्या सामान्य चुका',
          paragraphs: [
            `अपूर्ण माहिती, दिशाभूल करणारे मथळे, चुकीचे टाइमस्टॅम्प किंवा डुप्लिकेट लिंक्स यामुळे क्रॉलिंग आणि इंडेक्सिंगवर नकारात्मक परिणाम होतो. नियमित तपासणी आणि अचूक मेटाडेटा वापरून या त्रुटी सहज टाळता येतात.`
          ]
        }
      ],
      takeaways: [
        `${ch.focus} हे नियमित संपादकीय व तांत्रिक प्रक्रियेचा भाग बनवा.`,
        `मोबाईल वाचकांसाठी स्पष्ट, वेगवान आणि जाहिरात-अडथळामुक्त रचना ठेवा.`,
        `प्रत्येक बदलाची पडताळणी Google Search Console व चाचणी साधनांनी करा.`
      ],
      checklist: [
        `संबंधित पृष्ठ किंवा सेटिंगवर तांत्रिक तपासणी पूर्ण केली आहे का?`,
        `मराठी मजकूर, शीर्षक आणि तारीख अचूक व स्पष्ट आहेत का?`,
        `पुढील प्रकरणाकडे जाण्यापूर्वी आवश्यक नोंदी जतन केल्या आहेत का?`
      ]
    };
  }

  const chapters = [];
  parts.forEach((part) => {
    part.chapters.forEach((ch) => {
      chapters.push(buildChapterContent(part, ch));
    });
  });

  const appendices = [
    {
      id: 'app-a',
      code: 'परिशिष्ट अ',
      title: 'Google News प्रकाशक पात्रता तपासणी यादी (Master Checklist)',
      minutes: 6,
      summary: 'वेबसाइट Google News आणि Discover साठी तयार आहे का हे तपासण्यासाठी संपूर्ण संपादकीय आणि तांत्रिक यादी.',
      sections: [
        {
          heading: 'संपादकीय पारदर्शकता तपासणी',
          paragraphs: [
            'About Us, Contact Us, Editorial Policy, Corrections Policy आणि Privacy Policy ही सर्व पृष्ठे मुख्य मेन्यू किंवा फुटरमध्ये सहज उपलब्ध असावीत. प्रत्येक बातमीवर स्पष्ट लेखक नाव (Byline) आणि अचूक तारीख-वेळ असावी.'
          ]
        },
        {
          heading: 'तांत्रिक सुसज्जता तपासणी',
          paragraphs: [
            'HTTPS सक्रिय असावा, Core Web Vitals हिरव्या श्रेणीत असावेत, NewsArticle Schema त्रुटीविरहित असावा आणि Google News Sitemap मध्ये मागील ४८ तासांच्या बातम्या अद्ययावत असाव्यात.'
          ]
        }
      ],
      takeaways: [
        'कोणतीही नवीन न्यूज साइट लाँच करण्यापूर्वी ही यादी पूर्णपणे तपासा.',
        'दर महिन्याला Search Console सह तांत्रिक पुनरावलोकन करा.'
      ],
      checklist: [
        'सर्व पॉलिसी पाने थेट लिंक केलेली आहेत का?',
        'Schema Validator मध्ये ० त्रुटी आहेत का?'
      ]
    },
    {
      id: 'app-b',
      code: 'परिशिष्ट ब',
      title: 'NewsArticle आणि Organization JSON-LD नमुना टेम्पलेट्स',
      minutes: 7,
      summary: 'बातमीच्या पानावर आणि मुख्य पृष्ठावर वापरण्यासाठी प्रमाणित Structured Data रचना मार्गदर्शक.',
      sections: [
        {
          heading: 'NewsArticle मधील आवश्यक घटक',
          paragraphs: [
            'प्रत्येक बातमीच्या पानावर @type: "NewsArticle", headline, datePublished (ISO 8601 फॉरमॅट +05:30 सह), dateModified, author (@type: Person), publisher (@type: NewsMediaOrganization) आणि किमान 1200px रुंदीचा image URL असणे आवश्यक आहे.'
          ]
        }
      ],
      takeaways: [
        'JSON-LD स्क्रिप्ट नेहमी <head> किंवा लेखाच्या सुरुवातीस ठेवा.',
        'प्रत्येक बदला नंतर Rich Results Test चालवा.'
      ],
      checklist: [
        'datePublished मध्ये IST टाइमझोन (+05:30) समाविष्ट आहे का?',
        'Author URL कार्यरत लेखक प्रोफाइलकडे जातो का?'
      ]
    },
    {
      id: 'app-c',
      code: 'परिशिष्ट क',
      title: 'Robots.txt आणि Google News XML Sitemap नमुना संदर्भ',
      minutes: 5,
      summary: 'क्रॉलर्सना अचूक दिशा देण्यासाठी स्वच्छ Robots.txt आणि News Sitemap नियम.',
      sections: [
        {
          heading: 'Robots.txt सर्वोत्तम रचना',
          paragraphs: [
            'प्रशासकीय (Admin/Login) पाने वगळता सर्व बातम्या, CSS, JavaScript आणि इमेज फाईल्स Googlebot व Googlebot-News साठी खुल्या ठेवा. Robots.txt च्या तळाशी मुख्य Sitemap आणि News Sitemap चा पूर्ण URL नमूद करा.'
          ]
        }
      ],
      takeaways: [
        'News Sitemap मध्ये केवळ मागील ४८ तासांत प्रकाशित झालेल्या बातम्या ठेवा.',
        'एका News Sitemap मध्ये कमाल १००० URLs मर्यादा पाळा.'
      ],
      checklist: [
        'CSS किंवा JS फोल्डर चुकून Disallow केलेले नाहीत ना?',
        'News Sitemap सर्च कन्सोलमध्ये यशस्वीरित्या वाचला जात आहे का?'
      ]
    },
    {
      id: 'app-d',
      code: 'परिशिष्ट ड',
      title: 'संपादकीय धोरण आणि चूक दुरुस्ती (Corrections) नमुना मसुदा',
      minutes: 5,
      summary: 'मराठी न्यूज पोर्टलवर विश्वासार्हता निर्माण करण्यासाठी उपयुक्त संपादकीय व दुरुस्ती धोरणाची रूपरेषा.',
      sections: [
        {
          heading: 'पारदर्शक चूक दुरुस्ती प्रक्रिया',
          paragraphs: [
            'बातमीमध्ये कोणतीही तथ्यात्मक चूक आढळल्यास ती त्वरित दुरुस्त करून लेखाच्या तळाशी किंवा वरती दुरुस्तीची नोंद (Correction Note) तारखेसह द्यावी. यामुळे वाचकांचा व Google च्या मूल्यांकन प्रणालीचा विश्वास वाढतो.'
          ]
        }
      ],
      takeaways: [
        'चूक लपवण्याऐवजी स्पष्टपणे अद्ययावत करा.',
        'वाचकांना चूक कळवण्यासाठी स्पष्ट ईमेल किंवा संपर्क फॉर्म द्या.'
      ],
      checklist: [
        'वेबसाइटवर स्वतंत्र Corrections Policy पृष्ठ उपलब्ध आहे का?',
        'संपादकीय संपर्क ईमेल कार्यरत आहे का?'
      ]
    }
  ];

  window.DLA_COURSES_DATA['google-news-mastery'] = {
    id: 'google-news-mastery',
    title: 'Google News Mastery',
    subtitle: 'Marathi Practical Handbook',
    language: 'Marathi (मराठी)',
    category: 'journalism',
    status: 'available',
    badge: 'Available Now',
    totalParts: 11,
    totalChapters: 90,
    totalAppendices: appendices.length,
    estimatedHours: '10.5 hrs',
    description:
      'न्यूज वेबसाइटला Google News, Top Stories आणि Discover साठी तांत्रिकदृष्ट्या आणि संपादकीयदृष्ट्या तयार करण्याचे सविस्तर व्यावहारिक मार्गदर्शन.',
    overviewEnglish:
      'A complete 11-part, 90-chapter practical Marathi handbook covering Google News eligibility, Technical SEO, Schema, WordPress, Search Console, Discover, AI Workflows, and a live 8-stage project.',
    parts: parts,
    chapters: chapters,
    appendices: appendices
  };
})();
