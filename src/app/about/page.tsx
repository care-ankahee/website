import Image from 'next/image';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import styles from './page.module.css';

export const metadata = { title: 'About | Ankahee' };

const origin = [
  "Why we started Ankahee",
  "You know what a boundary is.",
  "You have watched the reels, saved the posts about communication, and maybe even talked it through with an AI tool late at night. You can probably explain what “boundaries” are better than most people.",
  "And yet, when your mumma goes quiet for three days, or your papa says, “After everything we have done for you,” you freeze, find yourself giving in, or drowning in guilt afterwards.",
  "We understand that gap. Because sometimes, knowing what you need to do and being able to do it are two very different things. Our experiences, relationships, family dynamics and the ways we have learnt to navigate them don't simply change because we have found the right words for them.",
  "That's why we started Ankahee. We wanted to create a space where you could go beyond knowing what is happening, and to understanding why certain patterns keep showing up, and what other possibilities might look like.",
];

const advice = [
  "The advice you find online might not account for the life you are living.",
  "A lot of mainstream therapy conversations and self-help advice draw on ideas where complete independence is the goal, family is something you separate from, and the right decision is the one that puts you first. As well-intententioned as they might be, they do not always account for the many relationships, responsibilities and expectations that shape our decisions.",
  "Because you might be:",
  "Making a career decision while knowing that your family has a stake in it too.",
  "Living with parents, in-laws or extended family well into adulthood.",
  "Carrying financial and emotional responsibilities towards people you love.",
  "Navigating an arranged marriage, or the expectations that come with being a husband, a daughter-in-law or a mother.",
  "Find yourself adjusting your mood, words or movements around a person’s temper to keep things at home calm.",
  "Weighing your choices against family expectations and log kya kahenge.",
  "We understand that “just say no” or “just put yourself first” isn't as simple when saying that no could also cost you something you value.",
  "You don’t love your family less because you want space or simply want to latch your door at night. Duty, loyalty and closeness are not problems you need to get rid of. They are part of who you are, and they can sit right alongside your wish for freedom. It is very much possible and we at Ankahee want to help duty and freedom co-exist.",
];

const statement = [
  "Ankahee is a therapy space built for the diverse culture of India, rooted in our values and context. We start with your unique story, what makes you, you. Then we wire in the family in which you grew up, your culture that may have influenced your decisions and systems that might be shaping your current life.",
];

const stuck = [
  "The thing that is keeping you stuck",
  "You have probably tried to make sense of things in different ways already. Maybe you have watched a reel, spoken to a chatbot, read a few articles or had a long conversation with a friend. These can offer perspective, reassurance and sometimes even a starting point.",
  "But advice that does not know your history, your relationships or what’s at stake for you may not always translate into what you need. Sometimes, it can leave you feeling pushed towards a confrontation you are not ready for, or a distance from someone you actually want to keep in your life. And when the suggested steps don't quite work, it's easy to wonder if you're the one doing something wrong.",
  "You don't have to figure it all out on your own, or follow the last reel you watched.",
  "At Ankahee, we make space to slow down, understand what's happening and work out what matters to you. Together, we explore the feelings, experiences and patterns that make certain choices difficult. We can work towards helping you feel more steady before a hard conversation, so your decisions come from a regulated, secure place and not from guilt, fear or pressure.",
  "Over time, this can mean finding new ways of responding, making choices that feel more aligned with your values, and building confidence in your ability to follow through, at your own pace.",
];

const vision = [
  "A community where seeking support is seen as a sign of strength, and reaching out doesn't have to wait until things feel unbearable.",
  "A culture where seeking and offering support are both seen as part of being human. Where asking for help doesn't take away from your ability to navigate life, but recognises that we aren't meant to do everything alone.",
  "A world where people have the space and support to better understand themselves, recognise their choices, and find the confidence to navigate life's challenges in their own way.",
  "Our mission is to make mental health understanding more accessible and meaningful, creating opportunities for people to make sense of their experiences, recognise their choices, and explore new ways of relating to themselves and others.",
];

export default function AboutPage() {
  const [originTitle, ...originCopy] = origin;
  const [adviceTitle, adviceIntro, listIntro, ...adviceBody] = advice;
  const examples = adviceBody.slice(0, -2);
  const adviceClosing = adviceBody.slice(-2);
  const [stuckTitle, ...stuckCopy] = stuck;
  const mission = vision.at(-1);

  return (
    <>
      <Header />
      <main>
        <section className={`${styles.wrap} ${styles.origin}`} aria-labelledby="origin-title">
          <div className={styles.portraits}>
            <div><Image src="/reetika-headshot.jpg" alt="Reetika Shah" fill sizes="(max-width: 780px) 45vw, 23vw" /></div>
            <div><Image src="/manvi-avatar.jpg" alt="Illustrated avatar for Manvi Jain" fill sizes="(max-width: 780px) 45vw, 23vw" /></div>
          </div>
          <div className={styles.prose}>
            <h1 id="origin-title">{originTitle}</h1>
            {originCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section className={styles.advice} aria-labelledby="advice-title">
          <div className={`${styles.wrap} ${styles.split}`}>
            <h2 id="advice-title" className="sticky-section-intro">{adviceTitle}</h2>
            <div className={styles.prose}>
              <p>{adviceIntro}</p>
              <p>{listIntro}</p>
              <ul>{examples.map((item) => <li key={item}>{item}</li>)}</ul>
              {adviceClosing.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section className={styles.statement} aria-label="Ankahee’s approach">
          <div className={styles.wrap}><p>{statement[0]}</p></div>
        </section>

        <section className={`${styles.wrap} ${styles.split} ${styles.stuck}`} aria-labelledby="stuck-title">
          <h2 id="stuck-title" className="sticky-section-intro">{stuckTitle}</h2>
          <div className={styles.prose}>
            {stuckCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section className={styles.vision} aria-labelledby="vision-title">
          <div className={`${styles.wrap} ${styles.split}`}>
            <h2 id="vision-title" className="sticky-section-intro">We imagine</h2>
            <div className={styles.prose}>
              <ul>{vision.slice(0, -1).map((item) => <li key={item}>{item}</li>)}</ul>
              <p className={styles.mission}>{mission}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
