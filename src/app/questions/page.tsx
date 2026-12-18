import { QUESTIONS, REPORTED_COUNT, COMPANIES_REPORTED } from '@/content/questions';
import { QuestionBank } from '@/components/questions/QuestionBank';
import { PageHead } from '@/components/PageHead';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'PM interview questions reported at Flipkart, Swiggy, Meesho, Paytm and more',
  description: 'Product manager interview questions reported by candidates at Indian and global companies, each linked to its public source, plus practice questions. Practise any of them with the mock interviewer.',
  path: '/questions'
});

export default function Questions() {
  return (
    <>
      <PageHead eyebrow="Question bank" title="questions candidates actually reported" body={`${REPORTED_COUNT} questions reported by candidates at ${COMPANIES_REPORTED.length} companies, each linked to the public post it came from, plus ${QUESTIONS.length - REPORTED_COUNT} practice questions in the same style. Reports are candidates\u2019 own accounts; we cannot confirm any single one.`} />
      <section className="wrap pb-24"><QuestionBank questions={QUESTIONS} /></section>
    </>
  );
}
