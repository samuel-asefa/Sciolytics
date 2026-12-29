import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Copyright, FileText, HeartHandshake, ShieldCheck, type LucideIcon } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { SUPPORT_EMAIL } from '../lib/site';
import { LEGAL_UPDATED } from '../lib/terms';
import './Legal.css';

interface Section { id: string; title: string; body: ReactNode }
interface Doc { path: string; name: string; title: string; icon: LucideIcon; lead: string; short: string[]; sections: Section[] }

const Mail = ({ about }: { about?: string }) => <a href={`mailto:${SUPPORT_EMAIL}${about ? `?subject=${encodeURIComponent(about)}` : ''}`}>{SUPPORT_EMAIL}</a>;
const Out = ({ to, children }: { to: string; children: ReactNode }) => <a href={to} target="_blank" rel="noreferrer">{children}</a>;

/** One row per kind of information: what it is, why it's kept and who can see it. */
function Facts({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="lg-table">
      <table>
        <thead><tr>{head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, n) => (n ? <td key={n} data-label={head[n]}>{c}</td> : <th key={n} scope="row">{c}</th>))}</tr>)}</tbody>
      </table>
    </div>
  );
}

const TERMS: Doc = {
  path: '/terms', name: 'Terms', title: 'Terms of Service', icon: FileText,
  lead: 'The agreement between you and Sciolytics when you use this site.',
  short: [
    'You need to be 13 or older to have an account. Anyone can read the guides and rules without one.',
    'What you write stays yours. You let us store it and show it to the people you share it with.',
    'Be decent to people, and only post things you have the right to share.',
    'Questions, guides and AI feedback can be wrong. The official Science Olympiad rules always win.',
    'Sciolytics is free and comes as it is, with no promises about scores or uptime.',
  ],
  sections: [
    { id: 'who', title: 'Who we are and who can use this', body: <>
      <p>Sciolytics is an independent, student-built study site for Science Olympiad. In these terms, “we” means the people who run it and “you” means whoever is using it.</p>
      <p>To have an account you must be at least 13, or older if the law where you live sets a higher age for signing up on your own. If you’re under 18, read these terms with a parent or guardian and use Sciolytics only if they’re fine with it. The event wiki, the rules pages and the help pages are open to everyone with no account.</p>
      <p>By signing in or using the site you agree to these terms, the <Link to="/privacy">Privacy Policy</Link> and the <Link to="/guidelines">Community Guidelines</Link>. If you don’t agree, please don’t use Sciolytics.</p>
    </> },
    { id: 'account', title: 'Your account', body: <>
      <p>You sign in with Google, so we never see or store a password. Keep your Google account safe, because anyone who can open it can open your Sciolytics account. Use your own account, don’t pretend to be someone else, and <Link to="/contact">tell us</Link> if you think someone got in.</p>
      <p>You can download your data or delete your account at any time from your <Link to="/profile#data">profile</Link>.</p>
    </> },
    { id: 'content', title: 'What you make here', body: <>
      <p>Tests, cheat sheets, notes, chat messages and anything else you write belong to you. You give us permission to store, copy, format and display them, only as far as running Sciolytics takes, and only to the people you share them with. That permission ends when you delete the content or your account.</p>
      <p>When you make a test public, any signed-in person can take it, rate it and see your name on it. If you make it private again or delete it, new people can’t open it, though results people already have stay with them.</p>
      <p>If you join a public league, any signed-in person can see the name and school you enter, with your level and weekly XP. Use your own name and your own school. We may take down an entry that’s fake, rude or someone else’s, or that got there by cheating, and stop that account from joining again.</p>
      <p>Only post what you have the right to share. That rules out tests under an embargo or from a tournament that hasn’t happened yet, and material whose owner hasn’t allowed it to be copied. The <Link to="/copyright">copyright page</Link> explains how to report a problem.</p>
    </> },
    { id: 'conduct', title: 'Using it fairly', body: <>
      <p>Follow the <Link to="/guidelines">Community Guidelines</Link>, and don’t:</p>
      <ul>
        <li>break the law, or harass, threaten, scam or impersonate anyone;</li>
        <li>use Sciolytics during a tournament or any other event where outside help isn’t allowed;</li>
        <li>try to reach other people’s accounts, teams or data, or get around limits and security;</li>
        <li>copy the question bank or guides in bulk, run bots against the site, or try to overload it;</li>
        <li>upload viruses or anything else meant to do damage;</li>
        <li>sell Sciolytics, or access to it.</li>
      </ul>
      <p>Found a security problem? Email <Mail about="Security problem" /> and give us time to fix it before telling others.</p>
    </> },
    { id: 'teams', title: 'Teams', body: <>
      <p>Whoever creates a team owns it. The owner, and the people they give a role to, decide who is on the team, moderate its chat and can remove messages and members. If you run a team, only give the join code to people you know, and act on reports.</p>
      <p>Coaches and teachers: if you ask students to use Sciolytics, it’s up to you to follow your school’s rules and get any permission it needs. Teams don’t have private one-to-one messages. Please keep it that way and talk to students in shared channels.</p>
      <p>When an owner deletes a team, its chat, rosters, assignments and calendar are erased for everyone on it.</p>
    </> },
    { id: 'accuracy', title: 'Study material, AI and safety', body: <>
      <p>We work hard to get things right, but questions, answer keys, guides, rule summaries and 3D models can contain mistakes. The current rules manual, its clarifications and your event supervisors have the final word on what’s allowed. Check them before you compete or build.</p>
      <p>Free-response grading, hints and test drafting use an AI model. It can be confidently wrong. The official answer key is always shown next to AI feedback so you can judge for yourself.</p>
      <p>Labs, launches, batteries, power tools and chemicals can hurt you. Nothing here replaces an adult who knows what they’re doing, protective gear, or your school’s safety rules.</p>
      <p>Score estimates and study plans are guesses to help you decide what to study. They don’t promise a result.</p>
    </> },
    { id: 'scioly', title: 'Science Olympiad', body: <>
      <p>Science Olympiad is a trademark of Science Olympiad, Inc. Sciolytics is not affiliated with, sponsored by or endorsed by Science Olympiad, Inc. or any state organization. Our rule sheets are our own summaries with links to the official manual. They don’t replace it.</p>
    </> },
    { id: 'ours', title: 'What belongs to us', body: <>
      <p>The Sciolytics name, design, guides, illustrations, 3D models and original questions belong to Sciolytics and the people who made them. Use them freely to study, to coach your team and in your classroom. Please don’t republish or sell them, or present them as yours. Questions from past tests belong to their authors and are credited where we know the source.</p>
    </> },
    { id: 'warranty', title: 'No promises', body: <>
      <p>Sciolytics is free and provided “as is” and “as available”. As far as the law allows, we make no warranties of any kind, including that it will be accurate, always available, secure, or fit for a particular purpose. Features can change or go away. Keep your own copy of anything you can’t afford to lose.</p>
      <p>As far as the law allows, Sciolytics and the people who build it aren’t responsible for indirect or accidental losses that come from using the site, such as lost data, a missed deadline or a tournament result. Some places don’t allow limits like these. Nothing in these terms takes away rights the law says you can’t give up.</p>
    </> },
    { id: 'ending', title: 'Removing content and closing accounts', body: <>
      <p>You can stop using Sciolytics whenever you like. We may remove content or suspend an account that breaks these terms, harms someone or puts the site at risk. Unless it’s urgent or the law says otherwise, we’ll tell you why, and you can ask us to look again by emailing <Mail about="Account decision" />.</p>
    </> },
    { id: 'changes', title: 'Changes to these terms', body: <>
      <p>When we change these terms we’ll update the date at the top. If the change matters to you, we’ll ask you to agree again the next time you sign in.</p>
    </> },
    { id: 'contact', title: 'Contact', body: <p>Email <Mail about="Terms question" />.</p> },
  ],
};

const PRIVACY: Doc = {
  path: '/privacy', name: 'Privacy', title: 'Privacy Policy', icon: ShieldCheck,
  lead: 'What Sciolytics knows about you, who can see it, and how to get rid of it.',
  short: [
    'No ads and no trackers, and we never sell your information.',
    'Your answers, scores, notes and plans are private to you. Your team sees your name and what you post to it.',
    'Leaderboards are up to you. You’re on one only after you press Join. The public ones show the name and school you choose to anyone signed in.',
    'Your rules manual stays in your browser. It is never uploaded.',
    'You can download everything or delete your account yourself, from your profile.',
    'Accounts are for people 13 and older.',
  ],
  sections: [
    { id: 'collect', title: 'What we keep, and why', body: <>
      <p>You can use the wiki, rules, build tools and help pages without telling us anything. If you sign in, this is what gets saved:</p>
      <Facts head={['What', 'Why', 'Who can see it']} rows={[
        ['Name, email address and picture from your Google account', 'To sign you in and show who you are', 'You. Your teams and test partners see your name, and partners see your picture. Nobody else sees your email.'],
        ['Profile details: school, location, graduation year, division, bio', 'All optional. Your division picks which questions you get', 'Only you'],
        ['Study activity: answers, scores, times, bookmarks, flashcards, study plan, build event runs, wiki notes and cheat sheets', 'To grade you, chart your progress and bring back what you missed', 'Only you'],
        ['XP, level, streak, quests and badges, worked out from your study activity', 'To show how far you’ve come', 'Only you, unless you join a leaderboard'],
        ['Team leaderboard, if you join: XP this week, last week and today, level, streak and the face you picked', 'So teammates can compare and cheer each other on', 'People on your teams, next to your name'],
        ['Public league, if you join: the name you enter, in full or with just your last initial, your school unless you leave it blank, XP this week, level and the face you picked', 'To rank people at about the same level and give them credit for it', 'Anyone signed in. You see exactly what they will before you join. Your email, picture, team and answers aren’t part of it.'],
        ['High fives and Question Rush duels: who sent it, the questions and both scores', 'To deliver them', 'You and the teammate. People who manage the team can also open them.'],
        ['Tests you write, and star ratings you give', 'So you can use and share them', 'Only you, until you share a test. Public tests show your name to anyone signed in.'],
        ['Team details: name, members, roles, rosters, assignments and calendar', 'To run your team', 'People on that team'],
        ['Team chat: messages, reactions, poll votes, edits, and when you’re typing', 'So the team can talk', 'People on that team. A removed message is erased for everyone.'],
        ['What you’ve read, muted or hidden in chat', 'To show what’s new', 'Only you'],
        ['Reports you send about a message', 'So managers can act on it', 'The people who manage that team, with your name'],
        ['Partner tests: names, pictures and answers', 'To share one answer sheet', 'People who have the six-character code'],
        ['That you agreed to the terms, and when', 'To keep a record of it', 'Only you'],
        ['Emails you send us', 'To answer you', 'The people who run Sciolytics'],
      ]} />
      <p>We ask for your birth month and year once, to check your age. The check happens in your browser and the date isn’t saved or sent.</p>
      <p>The companies that host the site also log technical details when your browser connects, such as your IP address, browser type and the page you asked for. They use these to deliver the site and stop abuse.</p>
    </> },
    { id: 'not', title: 'What we don’t do', body: <ul>
      <li>We don’t show ads or sell, rent or trade your information.</li>
      <li>We don’t use analytics or advertising trackers.</li>
      <li>We don’t ask for your phone number, home address, contacts or exact location, and there’s nothing to pay for.</li>
      <li>We don’t train AI on your answers, notes or chat. Google may use what you type into the <a href="#ai">AI features</a>, as explained below.</li>
    </ul> },
    { id: 'chat', title: 'Team chat', body: <>
      <p>Everyone on a team can read every channel on it, including older messages from before they joined. There are no private one-to-one messages. The owner and people with a chat role can delete messages, see reports and remove members.</p>
      <p>Chat isn’t end-to-end encrypted. The few people who run Sciolytics can technically reach stored messages. We only look when someone reports a problem to us, when something is broken, or when the law requires it.</p>
    </> },
    { id: 'ai', title: 'AI features', body: <>
      <p>Free-response grading, Bunsen’s hints and explanations, and AI test drafting run on Google’s Gemini. When you use one of them, the question, its answer key and what you typed are sent to Google. We don’t put your name or email in that text, though the request carries your sign-in so Google can tell it comes from a real user. Nothing else on the site is sent to an AI, including team chat.</p>
      <p>Depending on the plan the service runs on, Google may use what it receives to improve its products, and people at Google may review it. So don’t type personal information into an answer or a question for Bunsen. If you’d rather not use AI, stick to multiple choice and skip the Bunsen button.</p>
    </> },
    { id: 'companies', title: 'Companies that help run the site', body: <>
      <Facts head={['Company', 'What it does here', 'Its privacy page']} rows={[
        ['Google Firebase', 'Sign-in and the database where your account is stored', <Out to="https://firebase.google.com/support/privacy">Firebase privacy</Out>],
        ['Google Gemini', 'The AI features described above', <Out to="https://aistudio.google.com/docs/terms">Gemini API terms</Out>],
        ['Google Fonts', 'Sends the site’s fonts to your browser, which shows Google your IP address', <Out to="https://developers.google.com/fonts/faq/privacy">Google Fonts privacy</Out>],
        ['Vercel', 'Hosts the pages', <Out to="https://vercel.com/legal/privacy-policy">Vercel privacy</Out>],
        ['Gmail', 'Our inbox, if you email us', <Out to="https://policies.google.com/privacy">Google privacy</Out>],
      ]} />
      <p>Guides also link to other sites, such as YouTube and soinc.org. Those sites only learn about you if you open the link, and then their own policies apply.</p>
      <p>Otherwise we share information only if the law requires it, or if it’s needed to protect someone from serious harm. If someone else ever takes over running Sciolytics, this policy will keep covering the information you already gave, and we’ll tell you first.</p>
    </> },
    { id: 'device', title: 'Cookies and storage on your device', body: <>
      <p>We don’t set advertising or tracking cookies, so there’s no cookie banner. Your browser stores a few things that make the site work:</p>
      <ul>
        <li><b>Staying signed in.</b> Firebase keeps a sign-in token. Google may set its own cookies in its sign-in window.</li>
        <li><b>Your settings.</b> Colors, brightness, background, menu, division and daily goal.</li>
        <li><b>Work in progress.</b> The test you’re taking, chat drafts, checklists on the rules pages, best Rush scores and copies of your plan, cards and XP so pages open faster.</li>
        <li><b>Your rules manual.</b> If you add your own copy of the PDF, it’s kept in this browser only.</li>
      </ul>
      <p>Clearing this site’s data in your browser removes all of it. Deleting your account clears it on the device you’re using.</p>
    </> },
    { id: 'keep', title: 'How long we keep it', body: <>
      <p>Your account information stays until you delete it or your account. Deleting your account erases your profile, study history, notes, tests, ratings and chat messages right away. If one of your messages had replies, it’s replaced with “This message was deleted.” Things you typed into shared team pages, such as an assignment or a name on a roster, belong to the team and stay until the team removes them. A report you sent stays with the team’s managers until they close it.</p>
      <p>Leaving a leaderboard takes your entry off it right away, and so does deleting your account. Changing your name or school there takes the old one down too. Public league entries older than last week go the next time you study. Duels go after two weeks. Leaving a team also removes your high fives and duels there.</p>
      <p>Partner tests are erased when their host deletes their account, or the next time that host starts a new one after 30 days. Google says it can take up to 180 days for deleted sign-in details to leave its backups, and that sign-in IP addresses are kept for a few weeks.</p>
    </> },
    { id: 'choices', title: 'Your choices', body: <>
      <ul>
        <li><b>See it or take it with you.</b> <Link to="/profile#data">Download your data</Link> as a file.</li>
        <li><b>Fix it.</b> Edit your <Link to="/profile">profile</Link>, tests, notes and messages.</li>
        <li><b>Delete it.</b> Delete single items where they are, or your <Link to="/profile#data">whole account</Link>.</li>
        <li><b>Change how you appear, or get off a leaderboard.</b> Edit your name and school on the <Link to="/leaderboard?tab=leagues">leagues page</Link>, or turn sharing off in <Link to="/settings#levels">settings</Link>.</li>
        <li><b>Ask us.</b> Email <Mail about="Privacy request" /> from the address on your account. We’ll answer within 30 days.</li>
      </ul>
      <p>Depending on where you live, such as California, the UK or the European Union, the law may give you more rights, including to object to how your information is used or to complain to a regulator. We’ll honor these rights wherever you live. We use your information because you asked for the service, because you agreed, or because we need it to keep the site safe.</p>
    </> },
    { id: 'children', title: 'Children, parents and schools', body: <>
      <p>Science Olympiad has younger competitors, so the wiki, the rules and the help pages work with no account and we don’t collect names or contact details there. Accounts are only for people 13 and older. We ask for a birth month and year before an account can be used. If the answer is under 13, the account and anything in it are deleted.</p>
      <p>If you’re a parent or guardian and think your child under 13 has an account, email <Mail about="Child’s account" />. We’ll show you what we have, delete it and stop collecting more. You can ask the same for a teenager in your care, including taking their name off a leaderboard.</p>
      <p>If you’re under 18, check with a parent or guardian before you put your name and school on a public league. You can study, earn XP and move up without joining one.</p>
      <p>Schools: we aren’t under contract with any school and we don’t collect education records from one. Coaches choose to use Sciolytics on their own.</p>
    </> },
    { id: 'safe', title: 'Keeping it safe', body: <>
      <p>Everything travels over an encrypted connection and Google encrypts the database. Database rules limit each person to their own account and teams, and we test them. No site can promise perfect security. If something goes wrong that puts your information at risk, we’ll tell you and say what to do.</p>
      <p>Google and Vercel store and process information in the United States and other countries. By signing in from somewhere else, you’re sending your information there.</p>
    </> },
    { id: 'changes', title: 'Changes to this policy', body: <p>We’ll update the date at the top when this changes. If we want to use your information in a new way, we’ll ask you first.</p> },
    { id: 'contact', title: 'Contact', body: <p>Email <Mail about="Privacy question" />.</p> },
  ],
};

const GUIDELINES: Doc = {
  path: '/guidelines', name: 'Community', title: 'Community Guidelines', icon: HeartHandshake,
  lead: 'For team chat, public tests, leaderboards, partner mode and anywhere else people meet on Sciolytics.',
  short: [
    'Treat people the way you’d want your teammates treated.',
    'Keep private details private, yours and other people’s.',
    'Don’t share tests that aren’t meant to be out yet.',
    'If something feels wrong, report it and tell an adult you trust.',
  ],
  sections: [
    { id: 'do', title: 'What makes a good team chat', body: <ul>
      <li>Help people who are new. Everyone missed that question once.</li>
      <li>Disagree about the answer, not about the person.</li>
      <li>Use threads and channels so people can find things later.</li>
      <li>Give credit when you share someone else’s notes or test.</li>
    </ul> },
    { id: 'dont', title: 'What isn’t allowed', body: <ul>
      <li><b>Bullying, hate or threats.</b> That includes insults about race, religion, gender, sexuality, disability or anything else about who someone is.</li>
      <li><b>Sexual content</b> of any kind. Anything sexual involving someone under 18 will be reported to the authorities.</li>
      <li><b>Private information.</b> No addresses, phone numbers, passwords, schedules or photos of someone who didn’t agree.</li>
      <li><b>Encouraging harm,</b> such as self-harm, eating disorders, drugs, weapons or dangerous stunts.</li>
      <li><b>Unreleased or stolen tests,</b> or asking for answers during a tournament.</li>
      <li><b>Spam, scams and pretending</b> to be someone else, including a fake name or school on a league.</li>
      <li><b>Using the leagues to find people.</b> Don’t look up, contact or bother someone because you saw their name and school there.</li>
    </ul> },
    { id: 'adults', title: 'Adults and students', body: <>
      <p>Teams often mix students and coaches, so Sciolytics has no private one-to-one messages. Adults should talk to students in channels the whole team can read, keep it about the team, and never ask a student to move to a private app.</p>
      <p>Tell a parent, a teacher or another adult you trust if anyone makes you uncomfortable, even if you’re not sure it counts.</p>
    </> },
    { id: 'report', title: 'How to report something', body: <>
      <p>In team chat, open the menu on a message and choose <b>Report</b>. It goes to the people who manage your team. You can also choose <b>Hide their messages</b> from someone’s picture. They won’t be told.</p>
      <p>If the problem is with a manager, a public test, a name on a league or something your team isn’t handling, email <Mail about="Report" />. Say where it happened and what was said. A screenshot helps. We won’t tell the person who reported them.</p>
    </> },
    { id: 'act', title: 'What happens next', body: <p>Depending on how serious it is, we may remove the content, give a warning, remove someone from a team or close their account. Serious threats and anything that puts a child at risk go to the authorities.</p> },
    { id: 'help', title: 'If someone needs help now', body: <>
      <p>We can’t watch chats around the clock. If someone is in danger, call your local emergency number (911 in the US).</p>
      <p>If you or a friend are thinking about suicide or self-harm, you can call or text <b>988</b> in the US and Canada at any hour. In other countries, <Out to="https://findahelpline.com">findahelpline.com</Out> lists free lines near you.</p>
    </> },
  ],
};

const COPYRIGHT: Doc = {
  path: '/copyright', name: 'Copyright', title: 'Copyright and Takedowns', icon: Copyright,
  lead: 'Where our material comes from, and how to have something of yours taken down.',
  short: [
    'If something of yours is here and you want it gone, email us and we’ll take it down while we look into it.',
    'Questions from past tests are credited to their source where we know it.',
    'We don’t host the Science Olympiad rules manual. We link to it.',
  ],
  sections: [
    { id: 'sources', title: 'Where the material comes from', body: <>
      <p>The guides, rule sheets, illustrations and 3D models are our own work. So are the practice questions marked “Sciolytics original”. The rest come from past invitational tests, study-session exams and practice tests shared by the Science Olympiad community, and each is tagged with its source. Public tests are written by the people named on them.</p>
      <p>The question bank is free and there are no ads on it. If you wrote a test we use and want your credit fixed, or want it removed, tell us.</p>
    </> },
    { id: 'manual', title: 'The rules manual', body: <p>The Science Olympiad rules manual belongs to Science Olympiad, Inc., which doesn’t allow it to be posted on other websites. Our rule sheets are original summaries that point to the official PDF on <Out to="https://www.soinc.org">soinc.org</Out>. The manual reader opens a copy you already have, and that file never leaves your browser. Please don’t post pages of the manual in public tests or chat.</p> },
    { id: 'takedown', title: 'Asking for something to be removed', body: <>
      <p>Email <Mail about="Copyright request" /> with:</p>
      <ol>
        <li>what the work is, and a link to the original if there is one;</li>
        <li>where it is on Sciolytics, with a link or a screenshot;</li>
        <li>your name and how to reach you;</li>
        <li>a statement that you believe in good faith that the use isn’t allowed by the owner, their agent or the law;</li>
        <li>a statement that what you’ve sent is accurate and, under penalty of perjury, that you own the work or can act for the owner;</li>
        <li>your signature. Typing your full name is fine.</li>
      </ol>
      <p>We aim to take it down within two business days while we look into it. If it was posted by a user, we’ll tell them what was removed and why.</p>
    </> },
    { id: 'counter', title: 'If your content was removed by mistake', body: <p>Reply with what was removed, why you have the right to share it, and your name and contact details, signed the same way. We’ll pass it to the person who complained. If we don’t hear within 14 days that they’ve gone to court over it, we may put it back.</p> },
    { id: 'repeat', title: 'Repeat problems', body: <p>We close accounts that keep posting material they don’t have the right to share.</p> },
  ],
};

const DOCS = [TERMS, PRIVACY, GUIDELINES, COPYRIGHT];

export default function Legal({ page }: { page: 'terms' | 'privacy' | 'guidelines' | 'copyright' }) {
  const doc = DOCS.find(d => d.path === `/${page}`)!;
  return (
    <div className="ui-page lg">
      <PageHead icon={doc.icon} title={doc.title}>{doc.lead}</PageHead>
      <nav className="lg-tabs" aria-label="Policies">
        {DOCS.map(d => <NavLink key={d.path} to={d.path} className={({ isActive }) => `ui-chip${isActive ? ' is-active' : ''}`}>{d.name}</NavLink>)}
        <span>Last updated {LEGAL_UPDATED}</span>
      </nav>
      <div className="lg-cols">
        <nav className="lg-toc" aria-label="On this page">
          {doc.sections.map(s => <a key={s.id} href={`#${s.id}`}>{s.title}</a>)}
        </nav>
        <article className="lg-text ui-card">
          <section className="lg-short">
            <h2>The short version</h2>
            <ul>{doc.short.map(s => <li key={s}>{s}</li>)}</ul>
          </section>
          {doc.sections.map(s => <section key={s.id} id={s.id}><h2>{s.title}</h2>{s.body}</section>)}
        </article>
      </div>
    </div>
  );
}
