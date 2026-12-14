import { individualSessionFee } from "./site";

interface Service {
  slug: string;
  title: string;
  summary: string;
  cycle: ServiceCycle;
  details: string[];
  cta: string;
  intro: string[];
  introList?: string[];
  introEnd?: string;
  concernLead: string;
  concerns: string[];
  concernEnd?: string;
  features: [title: string, description: string][];
  steps: [title: string, description: string][];
  faqs: [question: string, answer: string][];
}

export type ServiceCycleIcon =
  | "listen"
  | "understand"
  | "reflect"
  | "dialogue"
  | "care"
  | "review"
  | "workplace"
  | "team"
  | "plan"
  | "learn"
  | "practice";

export interface ServiceCycleStep {
  title: string;
  description: string;
  icon: ServiceCycleIcon;
}

export interface ServiceCycle {
  eyebrow: string;
  title: string;
  description: string;
  steps: [ServiceCycleStep, ServiceCycleStep, ServiceCycleStep, ServiceCycleStep, ServiceCycleStep, ServiceCycleStep];
}

export const therapistPracticeCycle: ServiceCycle = {
  eyebrow: "For therapists and psychologists",
  title: "A reflective cycle for clinical practice",
  description: "Notice your responses, consult thoughtfully and carry learning back into the therapeutic relationship. A prompt for reflection, not a prescribed clinical protocol.",
  steps: [
    { title: "Prepare", description: "Bring the session context, goals and questions you are holding.", icon: "plan" },
    { title: "Attend", description: "Listen to the client's language, feelings, pace and silences.", icon: "listen" },
    { title: "Notice", description: "Observe your own responses without rushing to interpret.", icon: "reflect" },
    { title: "Formulate", description: "Consider strengths, culture, relationships and more than one possibility.", icon: "understand" },
    { title: "Consult", description: "Use supervision or peer reflection to examine assumptions.", icon: "dialogue" },
    { title: "Adapt", description: "Discuss a next step with the client, then return to listening.", icon: "practice" },
  ],
};

export const services: Service[] = [
  {
    slug: "individual-therapy",
    title: "Individual Therapy",
    summary: "One-to-one online therapy to understand what keeps repeating and find ways of responding that feel right for you.",
    cycle: {
      eyebrow: "Individual therapy",
      title: "Care shaped around your experience",
      description: "Your therapist works alongside you, returning to what feels important as your understanding grows. There is no fixed pace or single route.",
      steps: [
        { title: "Listen", description: "Begin with what brings you here and what matters now.", icon: "listen" },
        { title: "Understand", description: "Explore feelings, relationships and ways you have learnt to cope.", icon: "understand" },
        { title: "Make meaning", description: "Consider how past and present contexts shape what you are experiencing.", icon: "reflect" },
        { title: "Choose a focus", description: "Agree together on what feels useful to work on.", icon: "dialogue" },
        { title: "Try new responses", description: "Explore changes at a pace that feels manageable.", icon: "practice" },
        { title: "Review together", description: "Notice what has shifted and decide where to go next.", icon: "review" },
      ],
    },
    details: [
      "Online across India",
      individualSessionFee,
    ],
    cta: "Book an individual session",
    intro: [
      "Individual therapy at Ankahee is an opportunity to understand yourself a little better: what’s happening in your life, why certain things keep feeling the same, and what you might want to do differently.",
      "Together, we make sense of your experiences, the ways you might have learnt to cope, and how they may shape your relationships with yourself and others. It is a space to make room for new ways of thinking, feeling and responding, and to work towards changes that resonate with you and the kind of life you want to live.",
    ],
    concernLead: "You might find yourself saying…",
    concerns: [
      "“I overthink a lot. I keep playing out various scenarios in my mind”",
      "“I just have not been able to sleep properly”",
      "“I find myself scrolling Instagram for hours”",
      "“I feel so meh. Like I am just existing on autopilot”",
      "“I just cannot say no”",
      "“I try so hard to do everything perfectly well. Sometimes I do manage, but then I am so exhausted that I just want to switch off and chill…”",
      "“I struggle to start something that I know is good for me, but I just cannot seem to get myself to do it.”",
      "“I am not able to relax and enjoy myself”",
      "“I don’t want to get angry. Most days, I manage to hold everything in. But sometimes it gets too much, and I end up taking it out on the people I love…”",
      "“I know I want to stop certain habits, but I just can’t seem to. I try really hard, but then I find myself doing them again.”",
      "“Everyone else seems to be okay. Why am I not able to?”",
      "“I am just not able to focus at work”",
      "“I used to really enjoy my hobbies, but they just don't feel good anymore.”",
      "“I don’t quite feel like myself anymore.”",
      "“I am just soooo tired”",
      "“I know I am like this, but what do I do??? I keep finding myself in this same cycle.”",
      "“I don’t really like myself”",
    ],
    features: [
      [
        "Culturally Sensitive Care",
        "Recognising the role of culture, family, relationships and social realities in shaping your experiences.",
      ],
      [
        "Queer-Affirmative & Inclusive",
        "A space where your identities, relationships and experiences are welcomed without judgement or assumptions.",
      ],
      [
        "Trauma-Informed Approach",
        "Respecting your boundaries, experiences and pace, while recognising how the past can shape the present.",
      ],
      [
        "Qualified & Supervised Therapists",
        "Our therapists are professionally trained and engage in regular clinical supervision to reflect on their work, strengthen their practice and uphold ethical standards of care.",
      ],
      [
        "Research-Informed Practice",
        "Our work draws on established psychological research and evidence-informed therapeutic approaches, with care tailored to your individual needs.",
      ],
      [
        "Connected & Coordinated Care",
        "When needed, we recognise the importance of working alongside psychiatrists and other mental health professionals to support your wellbeing.",
      ],
    ],
    steps: [
      ["Reach out", "Get in touch and tell us a little about what you’re looking for."],
      ["Talk about fit", "Have a short conversation to see whether Ankahee feels like a good fit."],
      ["Begin therapy", "Use the first session to explore what brings you here and ask questions."],
      ["Work together", "Get to know your patterns and explore different ways of responding."],
      ["Review progress", "Check in together about what has shifted and what you want to focus on next."],
    ],
    faqs: [
      ["What happens in the first therapy session?", "We talk about what brought you to therapy and what you hope might change. You can share at your own pace and ask questions about how we work."],
      ["Do I need to know what I want to work on before starting?", "You can come with a specific concern or simply wanting to understand yourself better. We can work out where to start together."],
      ["How often do sessions take place?", "Sessions are typically weekly or every two weeks, especially at the beginning. You and your therapist can review what works for your schedule and needs."],
      ["How long does therapy usually last?", "It depends on what you want to work on and what feels useful to you. You and your therapist can review your progress and decide together when to end."],
      ["Is therapy online or in person?", "Individual therapy is offered online."],
      ["What if I don't feel comfortable with my therapist?", "A good fit matters. You’re welcome to tell us what feels uncomfortable, and we can talk it through or help you explore other options."],
      ["What happens if I need support beyond what Ankahee offers?", "We can discuss what additional support might help and, when appropriate, help you find another professional or service."],
      ["Can I swear in front of my therapist?", "Yes. You can use the language that feels natural to you."],
      ["What happens if I tell my therapist about my substance use?", "You can bring it up at your own pace. Your therapist can explain confidentiality and its limits and talk through what kind of support may be helpful."],
      ["Can I take my session from my bed, in my PJs?", "Yes. Choose a place where you have enough privacy to speak comfortably."],
      ["What if I cry?", "That’s okay. You can take a moment, and we can go at your pace."],
      ["Can I lie to my therapist?", "It can take time to feel ready to share some things. You can say you’d rather leave a topic for another session, or come back to something you’ve already said."],
      ["Will you judge me for the things I tell you?", "We aim to meet what you share with curiosity and care. If you’re worried about how something might be received, you can talk about that with your therapist."],
    ],
  },
  {
    slug: "couples-therapy",
    title: "Couples Counselling",
    summary: "Support for partners to understand recurring patterns, hear each other differently, and work through what matters to them.",
    cycle: {
      eyebrow: "Couples counselling",
      title: "The relationship is part of the work",
      description: "A therapist helps you slow down recurring patterns and understand both partners' experiences, while keeping culture, family and context in view.",
      steps: [
        { title: "Hear both partners", description: "Make space for each person's experience and what matters to them.", icon: "listen" },
        { title: "Map the pattern", description: "Notice what happens between you when a difficult moment begins.", icon: "understand" },
        { title: "Explore the needs", description: "Consider what each response may be protecting or asking for.", icon: "reflect" },
        { title: "Practise new responses", description: "Try ways of speaking and listening that feel more workable.", icon: "dialogue" },
        { title: "Notice the impact", description: "Reflect on what feels different and what remains difficult.", icon: "care" },
        { title: "Review together", description: "Choose what to return to as your understanding develops.", icon: "review" },
      ],
    },
    details: [
      "Online across India",
      "Contact for pricing",
    ],
    cta: "Enquire about couples counselling",
    intro: [
      "Couples therapy at Ankahee is a space for the two of you to understand what's happening between you: why certain arguments keep coming back, why distance creeps in, and what each of you needs from the other.",
      "Together, we make sense of the patterns you've fallen into, the ways each of you has learnt to cope, and how these show up in your relationship. It's a space to slow things down, hear each other differently, and work towards a relationship that feels right for the two of you.",
      "Relationships in India rarely involve just two people. There may be in-laws in the next room or on the next call, a family that has opinions about when to have children, or a conversation about money that includes parents. Many models of couples work assume a nuclear, independent couple and treat the family as an outside factor. At Ankahee, we don't. We see family, culture, community, and expectations as part of your relationship, and we support you within the system that shapes you.",
      "Our work with couples differs from individual therapy in a few ways:",
    ],
    introList: [
      "The relationship is the client. In individual therapy, the focus is on you. Here, it is on what happens between you, and each person's experience matters equally.",
      "We don't take sides. We aren't here to decide who is right. We help each of you understand the other's experience.",
      "Both of you are part of the process. We work with the patterns you create as a pair and make space to hear each of you individually.",
    ],
    introEnd: "This work is for partners of any gender, in any kind of relationship: dating, engaged, married, arranged, long-distance, or somewhere in between.",
    concernLead: "You might find yourselves saying…",
    concerns: [
      "\"We keep having the same fight, just in different ways.\"",
      "\"We've stopped talking about anything that isn't logistics.\"",
      "\"I feel like I'm married to the whole family, not just my partner.\"",
      "\"I feel caught between my partner and my parents.\"",
      "\"I don't feel heard. I say something, and it somehow turns into an argument.\"",
      "\"We're roommates more than partners now.\"",
      "\"We disagree about money, and it never feels like only about money.\"",
      "\"We can't agree on when to have kids, or whether to.\"",
      "\"Things changed after the baby, and we haven't found our way back.\"",
      "\"I don't know who I'm supposed to be in this relationship: a wife, a daughter-in-law, a mother, or myself.\"",
      "\"We were set up through family, and we're still getting to know each other. We don't know if we're doing it right.\"",
      "\"One of us is much more private, and the other is much more expressive. We feel like we're from different worlds.\"",
      "\"We argue about everything: chores, plans, how we spend time.\"",
      "\"Something happened between us, and we don't know how to move past it.\"",
      "\"We're not sure if we want to stay together, and we want to figure that out with some support.\"",
      "\"I feel lonely, even when we're together.\"",
    ],
    features: [
      [
        "Rooted in India's Diversity",
        "Joint families, arranged and love marriages, inter-faith and inter-caste relationships, different languages, long-distance lives. We don't work from a single idea of what a \"healthy relationship\" looks like.",
      ],
      [
        "Culturally Sensitive Care",
        "Recognising the role of culture, family, relationships and social realities in shaping your experiences, including log kya kahenge, the roles expected of wives, husbands and parents, and what is said and unsaid at home.",
      ],
      [
        "Queer-Affirmative & Inclusive",
        "A space where your identities, relationships and experiences are welcomed without judgement or assumptions, whatever shape your relationship takes.",
      ],
      [
        "Trauma-Informed Approach",
        "Respecting your boundaries, experiences and pace, while recognising how your upbringing or past can shape the present, for each of you and for the two of you together.",
      ],
      [
        "Qualified & Supervised Therapists",
        "Our therapists are professionally trained and engage in regular clinical supervision to reflect on their work, strengthen their practice and uphold ethical standards of care.",
      ],
      [
        "Research-Informed Practice",
        "Our work draws on established psychological research and evidence-informed therapeutic approaches, with care tailored to the two of you.",
      ],
      [
        "Connected & Coordinated Care",
        "When needed, we recognise the importance of working alongside psychiatrists and other mental health professionals to support your wellbeing.",
      ],
    ],
    steps: [
      ["Reach out", "Either of you can get in touch. You don't need to have it all figured out."],
      ["Talk about fit", "A short conversation to understand what's bringing you here and whether we're the right fit for the two of you."],
      ["Begin therapy", "In the first session we get to know your relationship, your story, and the people and circumstances around you."],
      ["Work together", "The second and third session will be a little different where we connect with you 1:1 to understand what your individual goals are and then from the fourth session onwards we start working on what matters to both of you"],
      ["Review progress", "We pause together to look at what has shifted and what you'd like to focus on next."],
    ],
    faqs: [
      [
        "What happens in the first couples session?",
        "We get to know you both: what brought you here, how you met, what's working, and what's difficult. There's no pressure to share everything. The first session is about understanding each other's experience and seeing whether this feels like the right space.",
      ],
      [
        "Do we both need to agree on what to work on before starting?",
        "Not at all. It's common for partners to come with different ideas of what the problem is. Working out what you each need is part of the process.",
      ],
      [
        "What if only one of us wants to come?",
        "That's common too. We can talk through what feels possible. Couples work is most effective when both partners are involved, but we'll help you figure out the right starting point.",
      ],
      [
        "How often do sessions take place?",
        "Usually once a week or once every two weeks, depending on what feels right for you.",
      ],
      [
        "How long does couples therapy usually last?",
        "It varies with what you're working on. Some couples come for a few months and others stay longer. We review progress together along the way.",
      ],
      [
        "What if one of us doesn't feel comfortable with the therapist?",
        "Tell us. A good fit matters for both of you, and we'd rather you say so than stay quiet. We can talk it through or help find someone better suited.",
      ],
      [
        "Will you take sides?",
        "No. We're not here to decide who's right or wrong. We help each of you feel heard and understand the other better.",
      ],
      [
        "Can our family be part of the sessions?",
        "Our work is with the two of you, but family shapes your relationship, so we explore their role in it. If it ever feels useful to include a family member, we'd discuss that together first.",
      ],
      [
        "Can we come if we're in an arranged marriage or still getting to know each other?",
        "Yes. You don't need to be in trouble to come. Many couples come to build communication early.",
      ],
      [
        "Can we come if we're not married, or if we're a same-sex couple?",
        "Yes. Couples therapy at Ankahee is for any relationship, whatever its form.",
      ],
      [
        "What if we're thinking about separating?",
        "That's okay too. Our aim isn't to keep a relationship together at all costs, but to help you understand what's happening and make the choice that feels right for you.",
      ],
      [
        "What if we need support beyond what Ankahee offers?",
        "We'll tell you honestly and work with other professionals, such as a psychiatrist or an individual therapist for either of you, if needed.",
      ],
      [
        "Can we argue in front of the therapist?",
        "You can. We won't judge it, and it often helps us see your patterns.",
      ],
      [
        "What if one of us cries, or neither of us says anything?",
        "Both are okay. Tears and silence are welcome here, and we'll go at your pace.",
      ],
      [
        "What about confidentiality?",
        "What you share stays between us, with limited exceptions.",
      ],
    ],
  },
  {
    slug: "employee-wellbeing",
    title: "Employee Wellbeing Programs",
    summary: "Counselling, workshops, and facilitated group conversations shaped around your people and your workplace.",
    cycle: {
      eyebrow: "Employee wellbeing",
      title: "Support shaped around your workplace",
      description: "Mental health professionals work with organisations to shape and revisit support, while protecting the confidentiality of individual counselling.",
      steps: [
        { title: "Understand the context", description: "Learn about your people, workplace culture and existing support.", icon: "workplace" },
        { title: "Listen to employees", description: "Make room for different experiences across teams and roles.", icon: "listen" },
        { title: "Agree on priorities", description: "Identify the needs the programme should respond to.", icon: "plan" },
        { title: "Shape the support", description: "Choose a considered mix of counselling, workshops and group spaces.", icon: "care" },
        { title: "Gather feedback", description: "Review programme-level learning without sharing personal session details.", icon: "team" },
        { title: "Review and adapt", description: "Adjust the programme as people and workplace needs change.", icon: "review" },
      ],
    },
    details: [
      "Online and in-person by arrangement",
      "Contact for pricing",
    ],
    cta: "Request a consultation",
    intro: [
      "Looking after people at work is part of what makes a workplace good.",
      "How people feel at work affects how they relate to their colleagues, how they engage with their work, and how well they can keep going over time. Caring for mental health at work means supporting individuals, while also paying attention to the environments they spend their days in.",
      "At Ankahee, we work with organisations to build an Employee Wellbeing Program that fits their people. Our programmes bring together three forms of support: mental health awareness for teams and guidance for leaders on how to respond with care; confidential counselling and assessments for employees who need support; and facilitated group conversations where people can share what they are experiencing, talk through common workplace concerns, and connect with others.",
      "We begin by getting to know your people and shaping the programme around their needs. As those needs change, we revisit and adapt it together, so that employees feel supported and connected, and the workplace becomes a kinder place to be.",
    ],
    concernLead: "You might be noticing…",
    concerns: [
      "Workplace morale seems lower than usual, and people seem less enthusiastic about coming to work.",
      "Employees are taking more frequent leaves or finding it difficult to maintain a regular routine.",
      "People seem less engaged in team discussions, meetings or workplace activities.",
      "There is a growing sense of disconnection between colleagues or within teams.",
      "Employees seem overwhelmed by their workload and find it difficult to switch off.",
      "Communication between team members or managers and employees has become more challenging.",
      "Employees seem hesitant to voice concerns, share feedback or ask for support.",
      "You are noticing higher attrition or finding it difficult to retain employees.",
      "Managers want to support their teams but are not always sure how to approach conversations around mental health.",
      "There is a desire to create more opportunities for employees to connect, learn and grow together.",
    ],
    features: [
      [
        "Supporting Individuals & Organisations",
        "We look at employee wellbeing at two levels: the experiences of individual employees and the workplace environments they are part of. This helps organisations better understand their people, recognise areas that need attention and respond more thoughtfully.",
      ],
      [
        "Respecting Workplace Diversity & Culture",
        "Every team brings together people with different identities, backgrounds, languages and experiences. We take these differences into account when designing our programmes, creating spaces where employees feel respected, included and understood.",
      ],
      [
        "Multiple Pathways to Access Support",
        "From confidential individual counselling and mental health assessments to workshops, wellbeing initiatives and facilitated employee circles, we offer different ways for employees to engage with mental health support.",
      ],
      [
        "Building Understanding Across Teams",
        "We work with employees and leaders to encourage open conversations about mental health, strengthen awareness and help managers respond more sensitively to the needs of their teams.",
      ],
      [
        "Clinically Grounded & Research-Informed",
        "Our programmes draw on psychological research and established therapeutic approaches. Our work is supported by qualified mental health professionals, clinical supervision and ongoing learning.",
      ],
      [
        "An Ongoing, Collaborative Partnership",
        "We work closely with organisations, gather feedback and revisit our programmes to keep them relevant as their people and needs evolve.",
      ],
    ],
    steps: [
      [
        "Understanding Your Organisation",
        "We begin with a conversation to understand your organisation, its workplace culture, existing wellbeing initiatives and the needs you would like to address.",
      ],
      [
        "Designing the Programme",
        "Together, we identify priorities and put together a programme that works for your organisation. This may include counselling, assessments, workshops, employee circles and leadership sessions.",
      ],
      [
        "Bringing Support to Your People",
        "We introduce the programme to employees and make support accessible through the agreed initiatives, while ensuring clarity around confidentiality and how to reach us.",
      ],
      [
        "Staying Connected & Gathering Feedback",
        "We stay in touch with the organisation, gather feedback and pay close attention to how employees are engaging with the initiatives, while protecting individual confidentiality.",
      ],
      [
        "Reviewing & Evolving Together",
        "We revisit the programme periodically, reflect on what is working and identify what could be improved or introduced as the needs of your organisation evolve.",
      ],
    ],
    faqs: [
      [
        "What does an EWP with Ankahee include?",
        "Our EWPs can include individual employee counselling, mental health assessments, awareness workshops, wellbeing initiatives, facilitated employee circles and leadership sensitisation. The combination depends on your organisation's needs and priorities.",
      ],
      [
        "Is the programme customised for my organisation?",
        "Yes. We begin by understanding your organisation, its workplace culture, employee needs and existing wellbeing initiatives. Based on this, we work together to design a programme that is relevant to your people.",
      ],
      [
        "Can we start with just one service, such as employee counselling or a workshop?",
        "Absolutely. Organisations can begin with a specific initiative and explore additional forms of support as their needs evolve.",
      ],
      [
        "How do employees access counselling?",
        "We establish a clear process for employees to access support, which may include a dedicated point of contact, appointment scheduling and online or in-person sessions, depending on the arrangement with your organisation.",
      ],
      [
        "Will the organisation know what employees discuss in counselling?",
        "No. Individual counselling conversations remain confidential. We do not share session details or personal information with the organisation. Any programme-level feedback or reporting is shared in an anonymised and aggregated manner, with appropriate safeguards.",
      ],
      [
        "Can managers refer employees for counselling?",
        "Managers can encourage employees to access support, but participation in counselling remains voluntary. Employees can also reach out independently.",
      ],
      [
        "Can the EWP support employees across different locations?",
        "Yes. We can explore online counselling and virtual wellbeing initiatives to make support accessible to employees across locations. In-person services can also be discussed depending on organisational requirements.",
      ],
      [
        "How do we know whether the EWP is making a difference?",
        "We can review participation, employee feedback and anonymised programme-level trends at agreed intervals. These insights can help us understand what employees are engaging with and identify areas where additional support may be useful.",
      ],
      [
        "How long does an EWP engagement last?",
        "This depends on the scope and needs of your organisation. We can discuss short-term initiatives as well as longer-term partnerships with regular reviews.",
      ],
      [
        "How do we get started?",
        "You can reach out to us for an initial conversation. We would love to understand your organisation, what you are looking to address and how we might work together.",
      ],
    ],
  },
  {
    slug: "workshops",
    title: "Workshops & Support Groups",
    summary: "Practical workshops and facilitated groups for learning, reflection, and connection.",
    cycle: {
      eyebrow: "Workshops and support groups",
      title: "A facilitated space for learning and connection",
      description: "Facilitators shape sessions around a shared theme, give people choices about participation, and make room for learning together.",
      steps: [
        { title: "Choose a theme", description: "Start with a topic people want to understand or talk through.", icon: "plan" },
        { title: "Set shared expectations", description: "Make the purpose and ways to participate clear.", icon: "team" },
        { title: "Explore together", description: "Use conversation and reflection to consider different perspectives.", icon: "dialogue" },
        { title: "Practise a skill", description: "Try an idea or exercise that can be carried into everyday life.", icon: "practice" },
        { title: "Reflect as a group", description: "Notice what resonated, with sharing always a choice.", icon: "reflect" },
        { title: "Carry learning forward", description: "Take what was useful into daily life and future conversations.", icon: "learn" },
      ],
    },
    details: [
      "Online or in person, depending on the session",
      "See each session for registration details",
    ],
    cta: "Ask about upcoming sessions",
    intro: [
      "Sometimes, a single conversation can change how we see and understand ourselves, what we have been through, and the people around us.",
      "At Ankahee, we create spaces for you to learn, think things over, say what’s been on your mind, and hopefully, feel less alone. Our workshops explore themes around mental health, relationships, emotional wellbeing and growth, while our facilitated support groups bring together people who might be navigating similar things.",
      "Maybe it is learning something new, or finally finding the words for an experience, or maybe it is realising that someone else might be carrying something similar. We hope to make these spaces feel welcoming, nurturing and yours.",
    ],
    concernLead: "You might find yourself thinking…",
    concerns: [
      "“I want to understand myself and my emotions a little better.”",
      "“I wish I knew how to navigate difficult conversations and relationships.”",
      "“I want to learn how to set boundaries without feeling guilty.”",
      "“I wonder if other people struggle with the same things I do.”",
      "“I have so much on my mind, but I don’t always know how to put it into words.”",
      "“I would like to meet people who might understand what I am going through.”",
      "“I want to learn more about mental health, but I don’t know where to begin.”",
      "“I think it would help to hear how other people have navigated similar experiences.”",
      "“I want to make more space for myself, my interests and my growth.”",
      "“I am not necessarily looking for therapy, but I'd like a space to reflect and connect.”",
    ],
    concernEnd: "You don’t always need to be going through something difficult to want to be part of a conversation. Sometimes, curiosity is reason enough.",
    features: [
      [
        "Relevant to What People Are Navigating",
        "Our topics are informed by psychological research, common concerns people bring into therapy and the experiences people navigate in everyday life. From procrastination and setting boundaries to navigating relationships and self-worth, we explore things that matter to people.",
      ],
      [
        "Research-Informed, Culturally Grounded",
        "We draw on established psychological approaches and research, while paying attention to the cultural and social contexts in which people live. We want what people learn to feel relevant to their lives, not just sound good in theory.",
      ],
      [
        "Beyond Awareness, Towards Everyday Practice",
        "Our sessions go beyond introducing concepts. We share practical tools, exercises and ways of approaching everyday challenges that participants can reflect on and take with them beyond the session.",
      ],
      [
        "Spaces for Learning, Support & Growth",
        "Whether it's building awareness before difficulties arise, finding support while navigating a challenging experience, or making space for personal growth, our workshops and groups meet people at different points in their journeys.",
      ],
    ],
    steps: [
      [
        "Stay in the Loop",
        "Follow us on social media and keep an eye on our website for updates about upcoming workshops and support groups.",
      ],
      [
        "Find What Resonates",
        "Explore the themes, formats and details of each session to find something that feels relevant to what you are curious about or might be navigating.",
      ],
      [
        "Sign Up & Join Us",
        "Register for a session that interests you and we will share the details you need to be part of it.",
      ],
    ],
    faqs: [
      [
        "What’s the difference between a workshop and a support group?",
        "Workshops are structured around a particular theme and offer opportunities to learn, reflect and explore practical tools. Support groups bring together people with shared or similar experiences, offering a space to listen, share and connect with one another, with a facilitator guiding the conversation.",
      ],
      [
        "Do I need to be going through a difficult time to attend?",
        "Not at all. You might be curious about a topic, interested in learning something new, or simply looking for a space to reflect and connect. You don't need to be experiencing a particular difficulty to join.",
      ],
      [
        "Do I have to share personal experiences during a session?",
        "No. Sharing is always your choice. You are welcome to participate in ways that feel comfortable to you, whether that means speaking, listening, reflecting or taking part in an activity.",
      ],
      [
        "Are workshops and support groups a form of therapy?",
        "No. While these spaces may offer opportunities for reflection, learning and emotional support, they are not a substitute for individual or couples therapy. Support groups are facilitated spaces for shared experiences and connection, rather than group therapy.",
      ],
      [
        "Who can attend?",
        "This depends on the particular workshop or support group. Each listing will include details about who the session is intended for, along with any relevant eligibility or participation requirements.",
      ],
      [
        "Are the sessions held online or in person?",
        "We offer both online and in-person sessions, depending on the workshop or group. The format, location and other details will be shared with each announcement.",
      ],
      [
        "How do I register for a workshop or support group?",
        "You can find upcoming sessions on our website and social media pages. Each announcement will include registration details.",
      ],
      [
        "What if I register but can no longer attend?",
        "If your plans change, please let us know as early as possible. Any cancellation or refund arrangements will be shared in the registration details for that particular session.",
      ],
    ],
  },
];
