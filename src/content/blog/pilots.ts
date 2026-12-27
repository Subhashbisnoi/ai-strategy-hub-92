import type { Article } from "./types";
import { PUBLISHED } from "./published";

export const pilots: Article = {
  slug: "why-ai-pilots-stall",
  title: "Why AI pilots stall before production",
  summary:
    "A pilot can succeed and still go nowhere. Five decisions settle whether it reaches production, and all five can be made before it starts.",
  date: PUBLISHED,
  body: [
    {
      type: "p",
      text: "The usual AI pilot goes like this. A small team builds something in a few weeks, the demo goes well, and everyone agrees to take it further. Then it sits. Security has questions. The data came from an export that nobody has refreshed. The person who sponsored it has moved on to something else.",
    },
    {
      type: "p",
      text: "It is tempting to blame the model. Often the pilot answered the question it was given, which was whether a model can do this task at all. Production asks other questions: who owns it, what it is allowed to touch, how good is good enough, and who pays for it next year. If nobody asked those at the start, the pilot ends with all of them still open.",
    },
    {
      type: "p",
      text: "Our view is that you should settle five things before the build begins. None of them needs a model, and most can be handled in a few meetings with the right people in the room.",
    },
    { type: "h2", text: "1. Who owns it once it works" },
    {
      type: "p",
      text: "Name one person in the business who will answer for the result when the project team has gone. The owner should run the process that is changing. An innovation team can build a pilot, but it cannot decide that the claims department will work differently from Monday.",
    },
    {
      type: "p",
      text: "A simple test is to ask whose targets will move if this succeeds. If nobody's will, you have a demonstration, and you should budget for it as one.",
    },
    { type: "h2", text: "2. How it reaches live data" },
    {
      type: "p",
      text: "A pilot built on a one-off export proves very little about production. Live data arrives late, has gaps, changes format, and sits behind access rules that exist for good reasons.",
    },
    {
      type: "p",
      text: "Before you start, list each system the finished version would read from or write to. For each one, find out who controls access, how long approval takes, and whether the data may be sent to an outside model provider. If one of those approvals takes three months, ask for it on the first day. The pilot can use a sample while you wait, provided the request is already moving.",
    },
    { type: "h2", text: "3. How good is good enough" },
    {
      type: "p",
      text: "Without an agreed standard, every review turns into a discussion of the latest strange answer somebody found. One bad example can end a useful project, and one impressive example can keep a weak one alive.",
    },
    {
      type: "p",
      text: "Collect a set of real cases with the correct answers agreed by people who do the work. Include the awkward ones. Then settle three things in writing:",
    },
    {
      type: "list",
      items: [
        { lead: "The pass mark.", text: "Compare it with how people perform on the same cases today, because they make mistakes as well." },
        { lead: "The errors you will not accept.", text: "An average hides these. A system that is right 95 times in 100 is no use if the other five are payments to the wrong supplier." },
        { lead: "What happens when it is unsure.", text: "It should be able to stop and hand the case to a person, and that person needs time set aside for it." },
      ],
    },
    {
      type: "p",
      text: "Keep the test set. You will need it each time the model, the prompt or the data changes, for as long as the system runs.",
    },
    { type: "pull", text: "A pilot without a pass mark cannot fail. It cannot succeed either." },
    { type: "h2", text: "4. Who has to say yes" },
    {
      type: "p",
      text: "Security, legal, compliance, risk and IT operations may each have a say before anything goes live. If they see the project for the first time when it is finished, they will ask reasonable questions that take weeks to answer, and some of the answers may mean rebuilding.",
    },
    {
      type: "p",
      text: "Show them a one-page description before the build. Say what the system does, what data it uses, where that data goes, what it can do without a person, and what gets logged. Then ask each of them what would make them refuse. Their answers are part of the specification.",
    },
    {
      type: "p",
      text: "Decide the limits on its authority at this point too. Drafting a reply for someone to send is a smaller decision than sending it. Start with the smaller one, and widen it when you have the evidence.",
    },
    { type: "h2", text: "5. What it costs to keep" },
    {
      type: "p",
      text: "Pilots are often paid for from a one-time budget. Production needs a yearly one, covering model usage at full volume, hosting, monitoring, support and someone's time to fix things. Work out the cost for one item, multiply it by the real monthly volume, and find out whose budget it will sit in.",
    },
    {
      type: "p",
      text: "If no one is willing to carry that cost before the pilot, a good demo is unlikely to change their mind. You can learn that for the price of a conversation. The companion question, whether the benefit covers the cost, is one we take up in [how to judge whether an AI project will pay back](/blog/will-this-ai-project-pay-back).",
    },
    { type: "h2", text: "When a quick experiment is fine" },
    {
      type: "p",
      text: "Sometimes you only want to know whether a thing is possible. A few days of trying it out is a cheap way to learn, and it does not need five decisions first. Call it an experiment, set an end date, and tell everyone that it will be thrown away. The trouble starts when an experiment is presented as the first stage of a rollout that nobody has planned.",
    },
    { type: "h2", text: "A one-page test before you start" },
    {
      type: "table",
      caption: "Fill in the right-hand column before you approve the build",
      head: ["Decision", "What a finished answer looks like"],
      rows: [
        ["Owner", "One name, from the team whose process changes"],
        ["Data", "Each system listed, with access requested"],
        ["Standard", "A test set, a pass mark and the errors you will not accept"],
        ["Approval", "Each reviewer's conditions, in writing"],
        ["Running cost", "A yearly figure, and the budget it comes from"],
      ],
    },
    {
      type: "p",
      text: "If two or more rows are blank, fill them in before you build anything. The start date will slip a little. You are also far more likely to finish with something people use.",
    },
  ],
};
