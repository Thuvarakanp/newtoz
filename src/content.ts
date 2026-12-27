/** All claims here come from the public pages of newtoz.com (read 27 December 2026). */
import type { PoseName } from './mascot/poses';
export type Role = 'student' | 'tutor' | 'parent';
export const roles: Role[] = ['student', 'tutor', 'parent'];
const live = { student: ['student', 'student'], tutor: ['staff', 'teacher'], parent: ['parent', 'parent'] } as const;
/** The live site's own routes, kept so the new design can link into the working portals. */
export const liveUrl = (r: Role, signup = false) =>
  `https://newtoz.com/?landing=${live[r][0]}&auth=drawer&authRole=${live[r][1]}${signup ? '&authTab=signup' : ''}`;

export const roleInfo: Record<Role, { name: string; page: string; line: string; join: string; signIn: string }> = {
  student: { name: 'Student', page: 'student', line: 'Learn anytime and fly high.', join: 'Join as a student', signIn: 'Student sign in' },
  tutor: { name: 'Tutor', page: 'tutor', line: 'Teach, post notices, manage batches and fees.', join: 'Register as a tutor', signIn: 'Tutor sign in' },
  parent: { name: 'Parent', page: 'parent', line: 'Support them and be part of their journey.', join: 'Register as a parent', signIn: 'Parent sign in' },
};

export const shelf = [
  { t: 'Past papers', k: 'Past papers and schemes', d: 'Practise with past papers, then check yourself against the official marking schemes.', c: 'coral' },
  { t: 'Recorded lessons', k: 'The video repository', d: 'Missed something, or want to hear it again? Recorded lessons are kept here to replay.', c: 'yellow' },
  { t: 'Library', k: 'Books, tutes and notes', d: 'One online library for the books, tutes and notes that go with your classes.', c: 'aqua' },
  { t: 'Help desk', k: 'Advising and guidance', d: 'A place to ask when you are stuck, with advising and guidance for students.', c: 'cream' },
  { t: 'Sports and games', k: 'Scores and tournaments', d: 'Join inter-school tournaments, register squads, follow live fixtures and count the medals.', c: 'turquoise' },
] as const;

export const journeys: Record<Role, { pose: PoseName; t: string; d: string }[]> = {
  student: [
    { pose: 'waving', t: 'Join', d: 'Tell us your grade, medium and district.' },
    { pose: 'studying', t: 'Study', d: 'Work through your syllabus in lessons of 15 minutes.' },
    { pose: 'thinking', t: 'Test yourself', d: 'Sit timed papers that are marked automatically.' },
    { pose: 'celebrating', t: 'See how you did', d: 'Read your marks, the answer key and your ranking.' },
  ],
  tutor: [
    { pose: 'waving', t: 'Register', d: 'Add your subject and the medium you teach in.' },
    { pose: 'holding', t: 'Build a course', d: 'Sort papers, PDFs and videos into units and topics.' },
    { pose: 'pointing', t: 'Run the class', d: 'Pin notices, set homework and open timed quizzes.' },
    { pose: 'exploring', t: 'Keep track', d: 'Approve fee slips and spot who is falling behind.' },
  ],
  parent: [
    { pose: 'waving', t: 'Register', d: 'Use the Student ID shown on your child’s profile.' },
    { pose: 'exploring', t: 'Follow along', d: 'See class check-ins, attendance and homework.' },
    { pose: 'reading', t: 'Read the report', d: 'Download term report cards with tutor remarks.' },
    { pose: 'welcoming', t: 'Stay in touch', d: 'Message tutors and upload the monthly fee slip.' },
  ],
};

export const faqs = [
  ['Who is Newtoz for?', 'Students, tutors and parents in Sri Lanka. Each has a separate portal, and all three stay connected to the same classes.'],
  ['Which grades does it cover?', 'Grades 1 to 13, following the national curriculum. Chapters are broken into short lessons of about 15 minutes, each with a summary.'],
  ['How do the online tests work?', 'They are timed, and your marks are added up automatically. Afterwards you can check the answer key and see where you stand on the leaderboard.'],
  ['How do I link to my child’s account?', 'Register as a parent and enter their Student ID. You will find it on their profile in the student portal.'],
  ['How are tuition fees paid?', 'Parents can upload a bank deposit slip or pay online. The tutor reviews the payment, and you both keep a digital receipt.'],
  ['Which languages can I use?', 'Newtoz is offered in English, Sinhala and Tamil.'],
  ['Who do I contact if I need help?', 'Write to support@newtoz.com. Students can also use the help desk in their portal.'],
];

export const studentFeatures = [
  { pose: 'studying', t: 'Lessons that fit in 15 minutes', d: 'National curriculum chapters for Grades 1 to 13, broken into small lessons with summaries.' },
  { pose: 'thinking', t: 'Practice that feels like the exam', d: 'Timed online tests with automatic marks, answer keys and district leaderboards.' },
  { pose: 'holding', t: 'Homework with real feedback', d: 'Upload your work and get marks, a rubric and written comments from your teacher.' },
  { pose: 'celebrating', t: 'Room for the playing field', d: 'Enter inter-school tournaments, follow live fixtures and celebrate the medals.' },
] as const;
export const tutorFeatures = [
  ['Live noticeboard', 'Post announcements, homework and class notices. Edit, pin or delete them, and every student sees the change.'],
  ['Course and lesson studio', 'Arrange theory, revision and paper classes into units and topics, with PDFs, videos and past papers attached.'],
  ['Quizzes and ranking', 'Build timed multiple-choice tests that mark themselves and rank the batch.'],
  ['Fees, settled', 'Review bank slips, approve them in one click and see who has paid.'],
  ['Performance insights', 'Clear charts of homework, quiz averages and consistency show who needs help early.'],
];
export const parentFeatures = [
  ['Attendance and leave', 'See when your child checks in to class, send leave requests and read monthly attendance reports.'],
  ['Term report cards', 'Download report cards with subject rankings, tutor remarks and grade trends.'],
  ['Talk to tutors', 'Message course tutors and sports coaches securely, both ways.'],
  ['Fees and receipts', 'Upload a bank slip or pay online, and keep every receipt in one place.'],
];

export const quiz = [
  { s: 'Mathematics', q: 'What is 15% of 200?', o: ['15', '30', '35', '45'], a: 1, w: '10% of 200 is 20 and 5% is 10. Together they make 30.' },
  { s: 'Science', q: 'Which part of a plant cell captures sunlight to make food?', o: ['Nucleus', 'Cell wall', 'Chloroplast', 'Vacuole'], a: 2, w: 'Chloroplasts hold chlorophyll, the green pigment that captures light.' },
  { s: 'Geography', q: 'Which is the longest river in Sri Lanka?', o: ['Kelani', 'Mahaweli', 'Kalu', 'Walawe'], a: 1, w: 'The Mahaweli runs about 335 km and reaches the sea near Trincomalee.' },
];
