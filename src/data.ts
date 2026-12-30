import { Sermon, ChurchEvent, Leader, TimelineEvent, CarouselSlide, SermonarioEntry } from './types';

export const DICTIONARY = {
  pt: {
    navHome: 'Início',
    navAbout: 'Sobre',
    navServices: 'Cultos',
    navSermons: 'Sermões',
    navEvents: 'Eventos',
    navContact: 'Contato',
    
    // Home View
    heroSub: 'Desde 1912 firmados no Evangelho, intencionais no discipulado e frutíferos na missão.',
    heroBtnVisit: 'Venha nos Visitar',
    heroBtnSermons: 'Sermonário 2026',
    
    pastorTitle: 'Mensagem Pastoral',
    pastorGreeting: 'Seja bem-vindo à Igreja Cristã Evangélica Nova Vida!',
    pastorText1: 'Com raízes históricas no movimento evangélico pioneiro nacional desde 1912 e filiada à tradição da ICEB (Igreja Cristã Evangélica do Brasil), a ICENV tem sido um farol de proclamação fiel da Palavra de Deus e amor comunitário na Zona Norte de São Paulo.',
    pastorText2: 'Nossa congregação está centrada no Evangelho, no discipulado intencional e na missão de proclamar a graça de Jesus Cristo. Quer você esteja em busca de uma igreja para congregar ou de orientação bíblica sincera, nossas portas e comunhão estão abertas para acolher você e sua família.',
    pastorSignature: 'Pr. Vinicius Araújo Ferreira',
    pastorRole: 'Pastor Titular & Presidente',
    
    servicesTitle: 'Horários dos Cultos',
    servicesSub: 'Participe de nossas celebrações de adoração, comunhão e estudo da Palavra',
    sundayEbdTitle: 'Domingo, 9h30',
    sundayEbdDesc: 'Escola Bíblica Dominical (EBD) com classes de teologia bíblica, vida cristã e formação doutrinária para todas as idades.',
    sundayWorshipTitle: 'Domingo, 18h00',
    sundayWorshipDesc: 'Culto Solene de Adoração. Celebração comunitária reverente com louvor, oração e pregação bíblica expositiva.',
    wednesdayTitle: 'Terça-feira, 20h00',
    wednesdayDesc: 'Reunião de Oração e Estudo Bíblico. Momento congregacional no meio da semana para intercessão e aprofundamento bíblico.',
    planVisitBtn: 'Planeje sua Visita',

    latestSermonTitle: 'Série Expositiva em Destaque',
    latestSermonSub: 'Sermonário 2026: O Evangelho do Reino',
    latestSermonName: 'Exposição Contínua do Evangelho de Mateus & Advento',
    latestSermonBtn: 'VER SERMONÁRIO 2026',
    latestSermonVerse: '"Buscai, pois, em primeiro lugar, o seu reino e a sua justiça, e todas estas coisas vos serão acrescentadas." — Mateus 6:33',
    
    homeEventsTitle: 'Atividades e Cultos Regulares',
    homeEventsSub: 'Conheça nossa agenda semanal de celebrações, ensino e comunhão',
    seeMore: 'Saiba Mais',
    
    heritageTitle: 'Fidelidade Histórica desde 1912',
    heritageSub: 'Nossa Memória',
    heritageText1: 'Reconhecida como a primeira presença evangélica histórica na Zona Norte de São Paulo, a ICE Nova Vida resgata mais de um século de fidelidade sob a providência de Deus.',
    heritageText2: 'Conectada à fé reformada e ao vínculo denominacional da Igreja Cristã Evangélica do Brasil (ICEB / MEAR), mantemos a solenidade litúrgica, a centralidade das Escrituras e o compromisso comunitário com o amparo aos necessitados.',
    stat1Number: '112+',
    stat1Label: 'Anos de História',
    stat2Number: '1912',
    stat2Label: 'Ano de Fundação',
    stat3Number: 'ICEB',
    stat3Label: 'Vínculo Denominacional',
    
    // About View
    aboutHeroTitle: 'Nossa Fé, História e Governança',
    aboutHeroSub: 'Conheça nossos princípios doutrinários, raízes históricas e a liderança bíblica da congregação',
    mission: 'Missão',
    missionText: 'Firmados no Evangelho, intencionais no discipulado, frutíferos na missão. Glorificar a Deus por meio do culto solene, da pregação fiel das Escrituras e do amor compassivo na sociedade.',
    vision: 'Visão',
    visionText: 'Ser uma igreja bíblica vibrante, doutrinariamente sólida e acolhedora, que transforma vidas e proclama a soberania de Cristo em São Paulo.',
    values: 'Valores',
    valuesText: 'Autoridade e Inerrância Bíblica, Reverência Litúrgica, Graça e Discipulado, Mordomia Cristã, Ação Social Solidária.',
    
    historyTitle: 'Nossa Trajetória',
    leadershipTitle: 'Governança & Liderança Eclesiástica',
    leadershipSub: 'Quadro administrativo e presbiteral eleito para o Biênio 2026–2027',
    ctaAboutTitle: 'Quer nos conhecer pessoalmente?',
    ctaAboutSub: 'Será um privilégio receber você em nossa igreja neste domingo. Conheça nossa comunidade de fé e venha adorar a Deus conosco.',
    ctaAboutBtnVisit: 'Visite-nos no Domingo',
    ctaAboutBtnContact: 'Fale Conosco',
    
    // Services View
    servicesHeroTitle: 'Nossos Cultos e Encontros',
    servicesHeroSub: 'Liturgia solene, pregação bíblica expositiva e comunhão fraterna em Santana / Mandaqui',
    worshipTimesHeader: 'Horários das Reuniões Regulares',
    expectHeader: 'O que esperar ao nos visitar',
    expectText: 'Se você nos visitará pela primeira vez, prepare-se para encontrar um ambiente reverente que combina a solenidade do culto reformado com o calor do acolhimento cristão.',
    expectItem1Title: 'Música e Louvor Bíblico',
    expectItem1Desc: 'Nossa liturgia equilibra belos hinos sacros tradicionais com cânticos contemporâneos de conteúdo maduro e teocêntrico.',
    expectItem2Title: 'Pregação Expositiva Fiel',
    expectItem2Desc: 'Nossas mensagens fundamentam-se na exposição detalhada versículo a versículo das Escrituras, conectando a sã doutrina à vida prática.',
    expectItem3Title: 'Comunhão no Salão Sylvia Brown',
    expectItem3Desc: 'Após o culto, compartilhamos momentos fraternos de conversa e acolhimento comunitário.',
    expectItem4Title: 'Ensino Bíblico na EBD',
    expectItem4Desc: 'Classes formativas aos domingos às 9h30 para crianças, jovens e adultos, capacitando a igreja na Palavra da Verdade.',
    visitUsBoxTitle: 'Venha nos Fazer uma Visita',
    visitUsBoxText: 'Estamos localizados na Zona Norte de São Paulo, em local de fácil acesso em Santana / Mandaqui.',
    visitUsBoxAddress: 'Rua Luiz Antônio dos Santos, 54 — Santana / Mandaqui, São Paulo – SP, CEP 02460-000',
    
    // Sermons View
    sermonsHeroTitle: 'Sermonário Oficial 2026',
    sermonsHeroSub: 'Acompanhe a grade expositiva anual da ICENV através das Escrituras Sagradas',
    searchPlaceholder: 'Filtrar por texto bíblico ou tema...',
    allSeries: 'Todas as Séries',
    allPreachers: 'Todos os Pregadores',
    allThemes: 'Todos os Temas',
    filterSeries: 'Série',
    filterPreacher: 'Pregador',
    filterTheme: 'Tema',
    durationLabel: 'Duração',
    preachedOn: 'Data',
    noSermonsFound: 'Nenhum estudo ou sermão localizado com os filtros selecionados.',
    resetFilters: 'Limpar Filtros',
    sermonNewsletterTitle: 'Acompanhe Nossas Mensagens',
    sermonNewsletterSub: 'Siga o Instagram oficial @icenovavidasp para atualizações de cultos e transmissão ao vivo.',
    subscribeBtn: 'Acessar Instagram',
    emailPlaceholder: 'Seu e-mail principal',
    newsletterSuccess: 'Inscrição registrada! Que Deus abençoe.',
    
    // Events View
    eventsHeroTitle: 'Agenda & Atividades Eclesiásticas',
    eventsHeroSub: 'Participe ativamente dos encontros semanais, celebrações e frentes ministeriais da congregação',
    tabAll: 'Todas as Atividades',
    tabConferences: 'Cultos & Conferências',
    tabMinistries: 'Ministérios & Ação Social',
    locationLabel: 'Local',
    timeLabel: 'Horário',
    registerBtn: 'Participar',
    detailsBtn: 'Ver Detalhes',
    featuredEventHeader: 'Destaque Litúrgico',
    featuredEventBtn: 'Mais Informações',
    keepInformedHeader: 'Presença Digital da ICENV',
    keepInformedSub: 'Acompanhe as atualizações litúrgicas e avisos no Instagram oficial @icenovavidasp.',
    registerModalTitle: 'Informações da Atividade',
    registerModalText: 'Para mais detalhes ou orientações sobre esta atividade, entre em contato com a equipe pastoral.',
    closeBtn: 'Fechar',
    
    // Contact View
    contactHeroTitle: 'Fale Conosco',
    contactHeroSub: 'Tem alguma dúvida, pedido de oração ou deseja aconselhamento pastoral? Entre em contato conosco.',
    contactFormTitle: 'Envie uma mensagem',
    formName: 'Nome Completo',
    formEmail: 'Endereço de E-mail',
    formSubject: 'Assunto',
    formSubjectOption1: 'Informações Gerais',
    formSubjectOption2: 'Pedido de Oração',
    formSubjectOption3: 'Aconselhamento Pastoral',
    formSubjectOption4: 'Ação Social "Corpo & Alma"',
    formMessage: 'Mensagem',
    formSendBtn: 'ENVIAR MENSAGEM',
    formSendingBtn: 'ENVIANDO...',
    formSuccessTitle: 'Mensagem Enviada com Sucesso!',
    formSuccessDesc: 'Agradecemos sua mensagem. A equipe pastoral ou administrativa da ICENV retornará em breve.',
    contactInfoTitle: 'Canais Oficiais',
    contactAddress: 'Rua Luiz Antônio dos Santos, 54 — Santana / Mandaqui, São Paulo – SP, CEP 02460-000',
    contactPhone: 'Contato via WhatsApp Pastoral ou E-mail',
    contactEmail: 'contato@icenvsp.com.br',
    socialFollow: 'Siga-nos nas Redes Sociais',
    visitUsHeader: 'Cultos Regulares aos Domingos',
    visitUsSundayDetail: 'Estaremos muito felizes em receber você. Nossa Escola Bíblica Dominical é às 9h30 e o Culto Solene às 18h00.',
    mapTitle: 'Localização do Templo'
  },
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navServices: 'Services',
    navSermons: 'Sermons',
    navEvents: 'Events',
    navContact: 'Contact',
    
    // Home View
    heroSub: 'Since 1912 grounded in the Gospel, intentional in discipleship, and fruitful in mission.',
    heroBtnVisit: 'Come Visit Us',
    heroBtnSermons: '2026 Pulpit Calendar',
    
    pastorTitle: "Pastoral Message",
    pastorGreeting: 'Welcome to Nova Vida Evangelical Christian Church!',
    pastorText1: 'With historical roots in the national pioneer evangelical movement since 1912 and affiliated with ICEB (Evangelical Christian Church of Brazil), ICENV has been a beacon of biblical truth and community love in northern São Paulo.',
    pastorText2: 'Our congregation is centered on the Gospel, intentional in discipleship, and passionate about proclaiming the grace of Christ. Whether you are looking for a church home or seeking biblical guidance, our fellowship is open to welcome you and your family.',
    pastorSignature: 'Pastor Vinicius Araújo Ferreira',
    pastorRole: 'Senior Pastor & President',
    
    servicesTitle: 'Worship Schedule',
    servicesSub: 'Join us for our weekly celebrations, fellowship, and expository Bible study',
    sundayEbdTitle: 'Sunday, 9:30 AM',
    sundayEbdDesc: 'Sunday School (EBD) featuring systematic biblical theology, Christian living, and doctrinal education for all generations.',
    sundayWorshipTitle: 'Sunday, 6:00 PM',
    sundayWorshipDesc: 'Solemn Worship Service. A reverent congregational gathering with Christ-centered praise, prayer, and expository preaching.',
    wednesdayTitle: 'Tuesday, 8:00 PM',
    wednesdayDesc: 'Prayer Meeting & Bible Study. Mid-week congregational gathering for intercessory prayer and in-depth Scripture study.',
    planVisitBtn: 'Plan Your Visit',

    latestSermonTitle: 'Featured Expository Series',
    latestSermonSub: '2026 Pulpit Calendar: The Gospel of the Kingdom',
    latestSermonName: 'Continuous Exposition through the Gospel of Matthew & Advent',
    latestSermonBtn: 'VIEW 2026 SERMONARIO',
    latestSermonVerse: '"But seek first the kingdom of God and his righteousness, and all these things will be added to you." — Matthew 6:33',
    
    homeEventsTitle: 'Regular Services & Ministries',
    homeEventsSub: 'Explore our weekly schedule of worship, discipleship, and Christian fellowship',
    seeMore: 'Learn More',
    
    heritageTitle: 'Historical Faithfulness since 1912',
    heritageSub: 'Our Memory',
    heritageText1: 'Recognized as the earliest pioneer evangelical presence in northern São Paulo, ICE Nova Vida carries over a century of divine faithfulness.',
    heritageText2: 'Firmly rooted in the reformed faith and denominational unity with ICEB / MEAR, we uphold liturgical reverence, the sufficiency of Scripture, and active benevolence for families in need.',
    stat1Number: '112+',
    stat1Label: 'Years of History',
    stat2Number: '1912',
    stat2Label: 'Year of Foundation',
    stat3Number: 'ICEB',
    stat3Label: 'Denominational Heritage',
    
    // About View
    aboutHeroTitle: 'Our Faith, History & Governance',
    aboutHeroSub: 'Discover our theological foundations, pioneer origins, and biblical leadership roster',
    mission: 'Mission',
    missionText: 'Grounded in the Gospel, intentional in discipleship, fruitful in mission. Glorifying God through solemn worship, faithful exposition of Scripture, and compassionate service in society.',
    vision: 'Vision',
    visionText: 'To be a vibrant, doctrinally grounded, and welcoming church that transforms lives and proclaims the Lordship of Christ in São Paulo.',
    values: 'Values',
    valuesText: 'Biblical Inerrancy, Liturgical Reverence, Grace & Discipleship, Christian Stewardship, Compassionate Outreach.',
    
    historyTitle: 'Our Journey',
    leadershipTitle: 'Ecclesiastical Governance & Leadership',
    leadershipSub: 'Administrative board and presbytery elected for the 2026–2027 Biennium',
    ctaAboutTitle: 'Want to meet us in person?',
    ctaAboutSub: 'It will be our joy to welcome you this Sunday. Come experience our fellowship and worship God together with us.',
    ctaAboutBtnVisit: 'Visit Us this Sunday',
    ctaAboutBtnContact: 'Contact Us',
    
    // Services View
    servicesHeroTitle: 'Our Services & Gatherings',
    servicesHeroSub: 'Reverent liturgy, faithful expository preaching, and genuine Christian fellowship in Santana / Mandaqui',
    worshipTimesHeader: 'Regular Meeting Schedule',
    expectHeader: 'What to expect when visiting us',
    expectText: 'If you are joining us for the first time, prepare to find a reverent setting uniting the solemnity of reformed worship with warm brotherly love.',
    expectItem1Title: 'Theocentric Music & Praise',
    expectItem1Desc: 'Our liturgy blends traditional sacred hymnody with mature, scripturally sound contemporary songs.',
    expectItem2Title: 'Faithful Expository Preaching',
    expectItem2Desc: 'Our sermons systematically unpack verse-by-verse passages of Scripture, applying sound doctrine to everyday life.',
    expectItem3Title: 'Fellowship at Sylvia Brown Hall',
    expectItem3Desc: 'Following worship services, we gather for brotherly fellowship and community connection.',
    expectItem4Title: 'Sunday School Discipleship',
    expectItem4Desc: 'Classes every Sunday at 9:30 AM for children, youth, and adults, equipping the saints in God’s Word.',
    visitUsBoxTitle: 'Come Visit Us',
    visitUsBoxText: 'We are conveniently located in northern São Paulo, in the Santana / Mandaqui neighborhood.',
    visitUsBoxAddress: 'Rua Luiz Antônio dos Santos, 54 — Santana / Mandaqui, São Paulo – SP, CEP 02460-000',
    
    // Sermons View
    sermonsHeroTitle: 'Official 2026 Pulpit Calendar',
    sermonsHeroSub: 'Follow the annual systematic expository schedule of ICENV through the Holy Scriptures',
    searchPlaceholder: 'Filter by Scripture reference or topic...',
    allSeries: 'All Series',
    allPreachers: 'All Preachers',
    allThemes: 'All Themes',
    filterSeries: 'Series',
    filterPreacher: 'Preacher',
    filterTheme: 'Theme',
    durationLabel: 'Duration',
    preachedOn: 'Date',
    noSermonsFound: 'No sermons or studies found matching your criteria.',
    resetFilters: 'Clear Filters',
    sermonNewsletterTitle: 'Follow Our Pulpit Teaching',
    sermonNewsletterSub: 'Follow our official Instagram @icenovavidasp for weekly announcements and live broadcasts.',
    subscribeBtn: 'Open Instagram',
    emailPlaceholder: 'Your primary email',
    newsletterSuccess: 'Subscription confirmed! May God bless you.',
    
    // Events View
    eventsHeroTitle: 'Church Calendar & Ministries',
    eventsHeroSub: 'Participate actively in our weekly gatherings, special celebrations, and outreach initiatives',
    tabAll: 'All Gatherings',
    tabConferences: 'Worship & Conferences',
    tabMinistries: 'Ministries & Outreach',
    locationLabel: 'Location',
    timeLabel: 'Time',
    registerBtn: 'Participate',
    detailsBtn: 'View Details',
    featuredEventHeader: 'Liturgical Highlight',
    featuredEventBtn: 'More Information',
    keepInformedHeader: 'ICENV Digital Presence',
    keepInformedSub: 'Follow liturgy schedules and announcements on our official Instagram @icenovavidasp.',
    registerModalTitle: 'Event Information',
    registerModalText: 'For further details or pastoral questions regarding this activity, please reach out to our pastoral team.',
    closeBtn: 'Close',
    
    // Contact View
    contactHeroTitle: 'Contact Us',
    contactHeroSub: 'Have questions, prayer requests, or wish pastoral guidance? Send us a message.',
    contactFormTitle: 'Send a Message',
    formName: 'Full Name',
    formEmail: 'Email Address',
    formSubject: 'Subject',
    formSubjectOption1: 'General Information',
    formSubjectOption2: 'Prayer Request',
    formSubjectOption3: 'Pastoral Counseling',
    formSubjectOption4: 'Corpo & Alma Social Outreach',
    formMessage: 'Message',
    formSendBtn: 'SEND MESSAGE',
    formSendingBtn: 'SENDING...',
    formSuccessTitle: 'Message Sent Successfully!',
    formSuccessDesc: 'Thank you for contacting us. The pastoral or administrative team at ICENV will reply promptly.',
    contactInfoTitle: 'Official Channels',
    contactAddress: 'Rua Luiz Antônio dos Santos, 54 — Santana / Mandaqui, São Paulo – SP, CEP 02460-000',
    contactPhone: 'Contact via Pastoral WhatsApp or Official Email',
    contactEmail: 'contato@icenvsp.com.br',
    socialFollow: 'Follow Us on Social Media',
    visitUsHeader: 'Sunday Regular Services',
    visitUsSundayDetail: 'We are delighted to welcome you. Sunday School begins at 9:30 AM and Solemn Worship at 6:00 PM.',
    mapTitle: 'Sanctuary Location'
  }
};

// Cleaned sermons array: synthetic YouTube placeholders purged in favor of canonical Sermonário 2026 schedule
export const SERMONS: Sermon[] = [];

export const CHURCH_EVENTS: ChurchEvent[] = [
  {
    id: 'event-worship-sunday',
    day: 'Dom',
    month: { pt: 'SEMANAL', en: 'WEEKLY' },
    year: '2026',
    title: {
      pt: 'Culto Solene de Adoração',
      en: 'Solemn Worship Service'
    },
    description: {
      pt: 'Celebração comunitária principal de adoração a Deus com oração, cânticos congregacionais e pregação expositiva das Escrituras.',
      en: 'Primary congregational worship gathering with prayer, sacred songs, and faithful verse-by-verse preaching.'
    },
    time: '18:00',
    location: {
      pt: 'Nave do Templo — Santana / Mandaqui',
      en: 'Main Sanctuary — Santana / Mandaqui'
    },
    category: 'proximos',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'event-ebd-sunday',
    day: 'Dom',
    month: { pt: 'SEMANAL', en: 'WEEKLY' },
    year: '2026',
    title: {
      pt: 'Escola Bíblica Dominical (EBD)',
      en: 'Sunday School (EBD)'
    },
    description: {
      pt: 'Formação e ensino bíblico sistemático para todas as faixas etárias, fortalecendo a doutrina e a vida cristã prática.',
      en: 'Systematic biblical instruction for all generations, equipping disciples in sound doctrine and practical faith.'
    },
    time: '09:30',
    location: {
      pt: 'Salas Formativas & Salão Sylvia Brown',
      en: 'Classrooms & Sylvia Brown Fellowship Hall'
    },
    category: 'ministerios',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'event-prayer-tuesday',
    day: 'Ter',
    month: { pt: 'SEMANAL', en: 'WEEKLY' },
    year: '2026',
    title: {
      pt: 'Reunião de Oração e Estudo Bíblico',
      en: 'Prayer Meeting & Bible Study'
    },
    description: {
      pt: 'Encontro congregacional para intercessão pela igreja, famílias e pela cidade, com estudo da Palavra de Deus.',
      en: 'Congregational mid-week gathering for intercessory prayer and in-depth exploration of God’s Word.'
    },
    time: '20:00',
    location: {
      pt: 'Templo ICENV',
      en: 'ICENV Sanctuary'
    },
    category: 'proximos',
    image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'event-corpo-alma',
    day: 'Mensal',
    month: { pt: 'CONTÍNUO', en: 'ONGOING' },
    year: '2026',
    title: {
      pt: 'Ação Social "Corpo & Alma"',
      en: 'Corpo & Alma Social Benevolence'
    },
    description: {
      pt: 'Projeto contínuo de amparo social mediante fornecimento sistemático de cestas de alimentos e acompanhamento pastoral a famílias.',
      en: 'Ongoing benevolence program providing regular food baskets, spiritual care, and compassionate community relief.'
    },
    time: 'Acompanhamento Contínuo',
    location: {
      pt: 'Sede ICENV e Comunidade',
      en: 'ICENV Campus & Community'
    },
    category: 'ministerios',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'event-gestao-financeira',
    day: 'Curso',
    month: { pt: 'FORMAÇÃO', en: 'TRAINING' },
    year: '2026',
    title: {
      pt: 'Treinamento: Básico de Gestão Financeira',
      en: 'Biblical Financial Stewardship Training'
    },
    description: {
      pt: 'Programa formativo em 3 módulos: 1. Dinheiro x Bíblia (Mordomia); 2. Dinheiro x Consumo (Consciência); 3. Dinheiro x Planejamento (Orçamento).',
      en: '3-module biblical curriculum: 1. Money x Scripture (Stewardship); 2. Money x Consumerism; 3. Money x Budget Planning.'
    },
    time: 'Conforme Módulos Especiais',
    location: {
      pt: 'Salão Sylvia Brown Fernandes',
      en: 'Sylvia Brown Fernandes Hall'
    },
    category: 'ministerios',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80'
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '1912',
    title: {
      pt: 'Raízes Pioneiras na Zona Norte',
      en: 'Pioneer Origins in Northern São Paulo'
    },
    description: {
      pt: 'Início do trabalho evangelístico pioneiro reconhecido como o primeiro testemunho evangélico organizado da Zona Norte de São Paulo.',
      en: 'Beginning of the pioneering ministry recognized as the earliest organized evangelical witness in northern São Paulo.'
    }
  },
  {
    year: 'Tradição',
    title: {
      pt: 'Vínculo Denominacional com a ICEB',
      en: 'Denominational Heritage with ICEB'
    },
    description: {
      pt: 'Integração à história da Igreja Cristã Evangélica do Brasil (ICEB) e filiação regional ao MEAR (Ministério de Evangelismo e Ação Regional).',
      en: 'Historical union with the Evangelical Christian Church of Brazil (ICEB) and regional partnership through MEAR.'
    }
  },
  {
    year: 'Patrimônio',
    title: {
      pt: 'Templo & Salão Sylvia Brown Fernandes',
      en: 'Sanctuary & Sylvia Brown Fernandes Hall'
    },
    description: {
      pt: 'Edificação e conservação do complexo eclesiástico na Rua Luiz Antônio dos Santos, abrigando a nave de adoração e salas comunitárias.',
      en: 'Development and preservation of the church campus on Rua Luiz Antônio dos Santos, serving worship and community fellowship.'
    }
  },
  {
    year: 'Hoje',
    title: {
      pt: 'Nossas Raízes Permanecem, Nossa Comunicação Evolui',
      en: 'Our Roots Remain, Our Communication Evolves'
    },
    description: {
      pt: 'Mais de 112 anos de fidelidade bíblica, pregação expositiva fiel e compromisso intencional no discipulado para as próximas gerações.',
      en: 'Over 112 years of biblical faithfulness, expository preaching, and intentional discipleship for future generations.'
    }
  }
];

export interface LeadershipMember {
  role: { pt: string; en: string };
  name: string;
}

export interface LeadershipStructure {
  period: { pt: string; en: string };
  mandate: { pt: string; en: string };
  board: LeadershipMember[];
  elders: LeadershipMember[];
  deacons: LeadershipMember[];
}

export const LEADERSHIP_BIENNIUM: LeadershipStructure = {
  period: {
    pt: 'Liderança — Biênio 2026 / 2027',
    en: 'Leadership — 2026 / 2027 Biennium'
  },
  mandate: {
    pt: 'Mandato eleito até 31/12/2027',
    en: 'Term in office until 12/31/2027'
  },
  board: [
    {
      role: { pt: 'Presidente (Pastor Titular)', en: 'President (Senior Pastor)' },
      name: 'Vinicius Araújo Ferreira'
    },
    {
      role: { pt: 'Vice-Presidente', en: 'Vice-President' },
      name: 'Cesar Augusto Figueiredo'
    },
    {
      role: { pt: 'Primeiro Tesoureiro', en: 'First Treasurer' },
      name: "Sandro D'Almeida Freitas"
    },
    {
      role: { pt: 'Segundo Tesoureiro', en: 'Second Treasurer' },
      name: 'Marcelo José Santos de Campos'
    },
    {
      role: { pt: 'Primeira Secretária', en: 'First Secretary' },
      name: 'Mercia Santos Campos'
    },
    {
      role: { pt: 'Segunda Secretária', en: 'Second Secretary' },
      name: 'Gabriele Ramos Costa da Silva'
    }
  ],
  elders: [
    {
      role: { pt: 'Presbítero', en: 'Ruling Elder' },
      name: 'Cesar Augusto Figueiredo'
    },
    {
      role: { pt: 'Presbítero', en: 'Ruling Elder' },
      name: 'Edeilton Salustiano dos Santos Junior'
    }
  ],
  deacons: [
    {
      role: { pt: 'Diaconisa', en: 'Deaconess' },
      name: 'Glaucia Oliani Chaves Leão'
    },
    {
      role: { pt: 'Diácono', en: 'Deacon' },
      name: 'Filipe Carlos Barbosa'
    },
    {
      role: { pt: 'Diácono', en: 'Deacon' },
      name: 'Fabio'
    },
    {
      role: { pt: 'Diácono', en: 'Deacon' },
      name: 'Odezanir Pires de Oliveira'
    }
  ]
};

export const LEADERS: Leader[] = [
  {
    id: 'leader-pr-vinicius',
    name: 'Pr. Vinicius Araújo Ferreira',
    role: {
      pt: 'Pastor Titular & Presidente',
      en: 'Senior Pastor & President'
    },
    bio: {
      pt: 'Pastor titular da Igreja Cristã Evangélica Nova Vida em São Paulo, dedicado à pregação bíblica expositiva, ao pastoreio congregacional e ao discipulado intencional.',
      en: 'Senior Pastor of Nova Vida Evangelical Christian Church in São Paulo, dedicated to expository biblical preaching, pastoral care, and intentional discipleship.'
    },
    category: 'pastoral'
  }
];

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'slide-worship',
    tag: { pt: 'CULTO SOLENE', en: 'SOLEMN WORSHIP' },
    title: { pt: 'Domingo às 18h00 & EBD às 9h30', en: 'Sunday at 6:00 PM & EBD at 9:30 AM' },
    description: {
      pt: 'Adoração comunitária reverente, louvor congregacional e exposição contínua da Palavra de Deus em Santana / Mandaqui.',
      en: 'Reverent community worship, congregational praise, and faithful biblical exposition in northern São Paulo.'
    },
    buttonText: { pt: 'Nossos Cultos', en: 'Our Services' },
    buttonLink: 'cultos',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=80',
    sort_order: 1,
    active: true
  },
  {
    id: 'slide-sermonario',
    tag: { pt: 'SERMONÁRIO 2026', en: '2026 SERMONARIO' },
    title: { pt: 'O Evangelho do Reino: Exposição em Mateus', en: 'Gospel of the Kingdom: Matthew Exposition' },
    description: {
      pt: 'Acompanhe nosso ciclo expositivo anual versículo por versículo através do Evangelho de Mateus e a Série Especial de Advento.',
      en: 'Follow our systematic verse-by-verse preaching through the Gospel of Matthew and our Advent series.'
    },
    buttonText: { pt: 'Ver Sermonário 2026', en: 'View 2026 Sermonario' },
    buttonLink: 'sermoes',
    image: 'https://images.unsplash.com/photo-1504052434569-70ad58565b90?auto=format&fit=crop&w=1200&q=80',
    sort_order: 2,
    active: true
  },
  {
    id: 'slide-corpo-alma',
    tag: { pt: 'AÇÃO SOCIAL', en: 'SOCIAL OUTREACH' },
    title: { pt: 'Projeto "Corpo & Alma": Solidariedade Contínua', en: 'Corpo & Alma Project: Compassionate Care' },
    description: {
      pt: 'Amparo social continuado a famílias em vulnerabilidade mediante distribuição sistemática de cestas de alimentos e cuidado pastoral.',
      en: 'Ongoing community assistance providing food baskets, pastoral relief, and compassionate care to families in need.'
    },
    buttonText: { pt: 'Saiba Mais', en: 'Learn More' },
    buttonLink: 'eventos',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1200&q=80',
    sort_order: 3,
    active: true
  },
  {
    id: 'slide-formacao-financeira',
    tag: { pt: 'EDUCAÇÃO CRISTÃ', en: 'CHRISTIAN STEWARDSHIP' },
    title: { pt: 'Curso: Básico de Gestão Financeira Bíblica', en: 'Biblical Financial Stewardship Training' },
    description: {
      pt: 'Capacitação prática em mordomia cristã: Dinheiro x Bíblia, Dinheiro x Consumo e Dinheiro x Planejamento.',
      en: 'Practical formation in Christian stewardship: Scripture and money, conscious living, and biblical budgeting.'
    },
    buttonText: { pt: 'Conheça o Programa', en: 'Explore Curriculum' },
    buttonLink: 'sobre',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    sort_order: 4,
    active: true
  }
];

export const SERMONARIO_BOOKS: any[] = [];

export const SERMONARIO_2026: SermonarioEntry[] = [
  // AGOSTO
  {
    id: 'sermonario-2026-08-16',
    dia: '16',
    mes: '08',
    mesNome: { pt: 'Agosto', en: 'August' },
    dataIso: '2026-08-16',
    textoBiblico: 'Mateus 18.1-14',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'O Maior no Reino dos Céus', en: 'The Greatest in the Kingdom' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-08-23',
    dia: '23',
    mes: '08',
    mesNome: { pt: 'Agosto', en: 'August' },
    dataIso: '2026-08-23',
    textoBiblico: 'Mateus 18.15-20',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'A Reconciliação Fraterna', en: 'Brotherly Reconciliation' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-08-30',
    dia: '30',
    mes: '08',
    mesNome: { pt: 'Agosto', en: 'August' },
    dataIso: '2026-08-30',
    textoBiblico: 'Mateus 18.21-19.2',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'O Credor Incompassivo', en: 'The Unforgiving Servant' },
    tipo: 'exposicao'
  },

  // SETEMBRO
  {
    id: 'sermonario-2026-09-06',
    dia: '06',
    mes: '09',
    mesNome: { pt: 'Setembro', en: 'September' },
    dataIso: '2026-09-06',
    textoBiblico: 'Mateus 19.3-12',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'O Casamento e o Divórcio', en: 'Marriage and Divorce' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-09-13',
    dia: '13',
    mes: '09',
    mesNome: { pt: 'Setembro', en: 'September' },
    dataIso: '2026-09-13',
    textoBiblico: 'Mateus 19.13-30',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'Jesus e as Crianças • O Jovem Rico', en: 'Jesus, the Children and the Rich Young Ruler' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-09-20',
    dia: '20',
    mes: '09',
    mesNome: { pt: 'Setembro', en: 'September' },
    dataIso: '2026-09-20',
    textoBiblico: 'Mateus 20.1-16',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'Os Trabalhadores da Vinha', en: 'The Workers in the Vineyard' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-09-27',
    dia: '27',
    mes: '09',
    mesNome: { pt: 'Setembro', en: 'September' },
    dataIso: '2026-09-27',
    textoBiblico: 'Conferência Missionária',
    serie: { pt: 'Culto Especial', en: 'Special Service' },
    tituloTema: { pt: 'Conferência Missionária', en: 'Missionary Conference' },
    tipo: 'especial',
    destaque: true
  },

  // OUTUBRO
  {
    id: 'sermonario-2026-10-04',
    dia: '04',
    mes: '10',
    mesNome: { pt: 'Outubro', en: 'October' },
    dataIso: '2026-10-04',
    textoBiblico: 'Mateus 20.17-34',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'O Resgate do Filho do Homem', en: 'The Ransom of the Son of Man' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-10-11',
    dia: '11',
    mes: '10',
    mesNome: { pt: 'Outubro', en: 'October' },
    dataIso: '2026-10-11',
    textoBiblico: 'Mateus 21.1-17',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'A Entrada Triunfal em Jerusalém', en: 'The Triumphal Entry into Jerusalem' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-10-18',
    dia: '18',
    mes: '10',
    mesNome: { pt: 'Outubro', en: 'October' },
    dataIso: '2026-10-18',
    textoBiblico: 'Aniversário da igreja',
    serie: { pt: 'Culto Especial', en: 'Special Service' },
    tituloTema: { pt: 'Aniversário da igreja', en: 'Church Anniversary' },
    tipo: 'especial',
    destaque: true
  },
  {
    id: 'sermonario-2026-10-25',
    dia: '25',
    mes: '10',
    mesNome: { pt: 'Outubro', en: 'October' },
    dataIso: '2026-10-25',
    textoBiblico: 'Mateus 21.18-32',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'A Figueira Seca • Os Dois Filhos', en: 'The Withered Fig Tree • The Two Sons' },
    tipo: 'exposicao'
  },

  // NOVEMBRO
  {
    id: 'sermonario-2026-11-01',
    dia: '01',
    mes: '11',
    mesNome: { pt: 'Novembro', en: 'November' },
    dataIso: '2026-11-01',
    textoBiblico: 'Mateus 21.33-46',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'Os Lavradores Maus', en: 'The Wicked Tenants' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-11-08',
    dia: '08',
    mes: '11',
    mesNome: { pt: 'Novembro', en: 'November' },
    dataIso: '2026-11-08',
    textoBiblico: 'Mateus 22.1-14',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'As Bodas do Filho do Rei', en: 'The Wedding Feast' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-11-15',
    dia: '15',
    mes: '11',
    mesNome: { pt: 'Novembro', en: 'November' },
    dataIso: '2026-11-15',
    textoBiblico: 'Mateus 22.15-46',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'O Tributo a César • A Ressurreição', en: 'Tribute to Caesar • The Resurrection' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-11-22',
    dia: '22',
    mes: '11',
    mesNome: { pt: 'Novembro', en: 'November' },
    dataIso: '2026-11-22',
    textoBiblico: 'Mateus 23.1-39',
    serie: { pt: 'O evangelho do reino: uma exposição bíblica de Mateus', en: 'The Gospel of the Kingdom: Matthew Exposition' },
    tituloTema: { pt: 'Os Sete Ais aos Escribas e Fariseus', en: 'The Seven Woes' },
    tipo: 'exposicao'
  },
  {
    id: 'sermonario-2026-11-29',
    dia: '29',
    mes: '11',
    mesNome: { pt: 'Novembro', en: 'November' },
    dataIso: '2026-11-29',
    textoBiblico: 'Gn 1-2; Sl 8',
    serie: { pt: 'Série Advento 2026: A história do reino', en: 'Advent 2026 Series: The Story of the Kingdom' },
    tituloTema: { pt: 'Era uma vez um reino', en: 'Once upon a kingdom' },
    tipo: 'advento',
    destaque: true
  },

  // DEZEMBRO
  {
    id: 'sermonario-2026-12-04',
    dia: '04',
    mes: '12',
    mesNome: { pt: 'Dezembro', en: 'December' },
    dataIso: '2026-12-04',
    textoBiblico: 'Gn 2.15-17; 3.1-24',
    serie: { pt: 'Série Advento 2026: A história do reino', en: 'Advent 2026 Series: The Story of the Kingdom' },
    tituloTema: { pt: 'A rebelião no reino', en: 'The rebellion in the kingdom' },
    tipo: 'advento',
    destaque: true
  },
  {
    id: 'sermonario-2026-12-13',
    dia: '13',
    mes: '12',
    mesNome: { pt: 'Dezembro', en: 'December' },
    dataIso: '2026-12-13',
    textoBiblico: 'Gn 3.15; Rm 5.12-21; Êx 19.5-6; 1 Pe 2.8-10',
    serie: { pt: 'Série Advento 2026: A história do reino', en: 'Advent 2026 Series: The Story of the Kingdom' },
    tituloTema: { pt: 'O reino prometido', en: 'The promised kingdom' },
    tipo: 'advento',
    destaque: true
  },
  {
    id: 'sermonario-2026-12-20',
    dia: '20',
    mes: '12',
    mesNome: { pt: 'Dezembro', en: 'December' },
    dataIso: '2026-12-20',
    textoBiblico: 'Ap 11.15-19; 12.1-12',
    serie: { pt: 'Série Advento 2026: A história do reino', en: 'Advent 2026 Series: The Story of the Kingdom' },
    tituloTema: { pt: 'O reino que veio e virá', en: 'The kingdom that came and is to come' },
    tipo: 'advento',
    destaque: true
  },
  {
    id: 'sermonario-2026-12-27',
    dia: '27',
    mes: '12',
    mesNome: { pt: 'Dezembro', en: 'December' },
    dataIso: '2026-12-27',
    textoBiblico: 'Ações de graças',
    serie: { pt: 'Sermão de fim de ano', en: 'Year-End Sermon' },
    tituloTema: { pt: 'Ações de graças', en: 'Thanksgiving' },
    tipo: 'gratidao',
    destaque: true
  }
];


// Compatibility export
export const EVENTS: ChurchEvent[] = CHURCH_EVENTS;
