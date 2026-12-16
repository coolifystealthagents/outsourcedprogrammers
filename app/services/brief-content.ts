import type { ServiceBrief } from "./published-service-data";
import serviceHeadlines from "./service-headlines.json";
import serviceReviews from "./service-reviews.json";

const headlines: Partial<Record<string, string>> = serviceHeadlines;
const reviews: Partial<Record<string, {
  scenario: string;
  evidence: string;
  check: string;
  owner: string;
}>> = serviceReviews;

export function briefContent(slug: string, brief: ServiceBrief) {
  const review = reviews[slug];
  const steps = brief.workflow.map(({ title, description }) => ({ title, body: description }));
  const examples = [{ title: "A worked example", situation: brief.example, approach: "" }];
  const questions = [...brief.questions];

  if (review) {
    examples.push({
      title: "Review a routine exception",
      situation: review.scenario,
      approach: `Review packet. ${review.evidence}. Before closing the item. ${review.check}. Record the outcome alongside the source records.`,
    });
    questions.push({
      question: "Who reviews this exception?",
      answer: `${review.owner}. Keep the item open with its source references and next action until the owner confirms the outcome.`,
    });
  }

  return {
    title: headlines[slug] ?? brief.title,
    steps,
    scope: steps.map(({ title }) => title),
    workflow: steps.map(({ title, body }) => `${title}. ${body}`),
    examples,
    scenarios: examples.flatMap(({ situation, approach }) => approach ? [situation, approach] : [situation]),
    faqs: questions,
  };
}
