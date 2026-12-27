import type { Article } from "./types";
import { PUBLISHED } from "./published";

export const payback: Article = {
  slug: "will-this-ai-project-pay-back",
  title: "How to judge whether an AI project will pay back",
  summary:
    "Most business cases for AI leave out the three numbers that decide them. Here is a method your finance team can run in a spreadsheet, with a worked example.",
  date: PUBLISHED,
  body: [
    {
      type: "p",
      text: "A business case for an AI project usually has two numbers in it: what the build costs, and how many hours it will save. Divide one by the other and the answer is nearly always yes. That is the problem with it.",
    },
    {
      type: "p",
      text: "The missing numbers are how much of the work will really go through the system, what it costs to keep running, and what its mistakes cost you. Add those three and some projects still look good. Others stop making sense, and it is far cheaper to learn that in a spreadsheet.",
    },
    { type: "h2", text: "Start with what the work costs today" },
    {
      type: "p",
      text: "Pick one process and measure it before anyone builds anything. You need the volume in a normal month, the minutes each item takes, the loaded hourly cost of the people doing it, and the current error rate. Time a sample of real items. Asking a manager for an estimate gives you a number that everyone will argue about later.",
    },
    {
      type: "p",
      text: "If nobody can measure the process today, nobody will be able to show that it improved. Treat that as the first piece of work, and do not approve the build until it is finished.",
    },
    { type: "h2", text: "Then add the three missing numbers" },
    {
      type: "list",
      items: [
        {
          lead: "Adoption.",
          text: "The share of the work that goes through the new system. Some items will be too unusual for it, and some people will keep doing things the old way. Full adoption is a ceiling, so do not plan on it.",
        },
        {
          lead: "Running cost.",
          text: "Model usage, hosting, monitoring, support, and the time of whoever keeps it working when a supplier changes a document format or a model is retired. This continues for as long as the system does.",
        },
        {
          lead: "Error cost.",
          text: "The number of extra mistakes multiplied by what one mistake costs to find and put right. A wrong tag on a support ticket costs almost nothing. A wrong payment can cost more than the time saved on a hundred correct ones.",
        },
      ],
    },
    { type: "h2", text: "A worked example" },
    {
      type: "p",
      text: "These figures are hypothetical and rounded to keep the arithmetic easy to follow. They do not describe a client. Put your own numbers in their place, or start from [this spreadsheet](https://www.collabup.co.in/tools/ai-payback-model.xlsx), which has the example and the formulas filled in.",
    },
    {
      type: "p",
      text: "A finance team checks 60,000 supplier documents a year. Each takes 10 minutes, at a loaded cost of $20 an hour, so the work costs $200,000 a year. A proposed system would cut handling to 4 minutes a document, with a person still approving each one. It costs $80,000 to build.",
    },
    {
      type: "p",
      text: "The pitch assumes that every document goes through it and stops there. The plan assumes 70% adoption, $24,000 a year to run, and one extra error in every 100 documents at $50 each.",
    },
    {
      type: "table",
      caption: "Hypothetical example, first full year",
      head: ["", "The pitch", "The plan"],
      rows: [
        ["Documents handled", "60,000", "42,000"],
        ["Hours saved", "6,000", "4,200"],
        ["Value of those hours", "$120,000", "$84,000"],
        ["Running cost", "Left out", "$24,000"],
        ["Cost of extra errors", "Left out", "$21,000"],
        ["Yearly benefit", "$120,000", "$39,000"],
        ["Build cost", "$80,000", "$80,000"],
        ["Payback", "8 months", "About 25 months"],
      ],
      strongRows: [5, 7],
    },
    {
      type: "p",
      text: "It is the same system in both columns, and it works equally well in both. At 25 months the project may still be worth doing. It is a different decision from the one the pitch asked for, and it should compete for budget on those terms.",
    },
    { type: "h2", text: "Find the number that decides it" },
    {
      type: "p",
      text: "Change one assumption at a time and see which one moves the answer most. In this example it is adoption. At 40%, the yearly benefit falls to $12,000 and payback takes more than six years. To pay back within three years, adoption has to reach about 56%.",
    },
    {
      type: "p",
      text: "That tells you where to spend management attention. Removing every one of the extra errors would bring payback down to 16 months, which is worth having. Low adoption would sink the project, so making sure the team trusts the output and uses it comes first.",
    },
    { type: "pull", text: "If one assumption decides the outcome, test that assumption first, before you pay for the rest." },
    { type: "h2", text: "Ask where the saved hours go" },
    {
      type: "p",
      text: "Saved hours are not cash. They become money when you handle more volume with the same team, avoid a hire you had budgeted for, stop paying for overtime or outside help, or move people to work you can put a value on. Name which one applies and who is responsible for it. If the answer is that everyone will have a little more time, count the benefit as zero in the financial case and list it separately.",
    },
    {
      type: "p",
      text: "Some projects are worth doing for reasons other than hours, such as faster response to customers, fewer compliance failures or better decisions. Those can be good reasons. Pick the measure for them in advance too.",
    },
    { type: "h2", text: "Agree the stop rule before you start" },
    {
      type: "p",
      text: "Projects are hard to stop once people have worked on them, so write the rule down while nobody is invested. A useful stop rule names a measure, a threshold, a date and a person. For the example above it could read as follows.",
    },
    {
      type: "pull",
      text: "If fewer than 56% of documents go through the system by the end of month four, the finance director stops further spending until we know why.",
    },
    {
      type: "p",
      text: "The date should leave time for the team to learn the system, and be early enough that most of the running cost has not been spent. Do not move the threshold after you have seen the results.",
    },
    { type: "h2", text: "What to ask for before you approve" },
    {
      type: "list",
      ordered: true,
      items: [
        { text: "A measured baseline, with the sample it came from." },
        { text: "An adoption figure, and the reason to believe it." },
        { text: "A yearly running cost, with a named owner." },
        { text: "The cost of one error, and who catches it." },
        { text: "Where the saved hours go." },
        { text: "The stop rule, in one sentence." },
      ],
    },
    {
      type: "p",
      text: "A team that has thought the project through can answer these on one page. If it cannot, the project may still be a good one, but it is not ready for approval.",
    },
  ],
};
