import type { Article } from "./types";
import { PUBLISHED } from "./published";

export const aiSearch: Article = {
  slug: "geo-and-aeo-for-b2b",
  title: "What GEO and AEO mean for a B2B company",
  summary:
    "Buyers can now ask an AI assistant which suppliers to consider. You can influence the answer, and nobody can guarantee it. Here is where the line sits.",
  date: PUBLISHED,
  body: [
    {
      type: "p",
      text: "A buyer who once typed a phrase into a search engine can now ask an assistant to name five suppliers, compare them and explain the difference. Your company may be in that answer, missing from it, or described wrongly. Two terms have grown up around this. GEO stands for generative engine optimisation, and AEO for answer engine optimisation. In practice people use them for much the same work: being found, understood and cited by AI systems that write answers.",
    },
    {
      type: "p",
      text: "You should know that we sell this service, so we have an interest in your taking it seriously. We would still rather you bought it with clear expectations, from us or from anyone else.",
    },
    { type: "h2", text: "No one can guarantee a citation" },
    {
      type: "p",
      text: "The answers are written by systems that belong to other companies. They can vary with the wording of the question, and they change when the provider updates something. Google says of its own search that [indexing and serving are not guaranteed](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), even for a page that meets every requirement. If the operator will not promise you a place, a consultant cannot.",
    },
    { type: "pull", text: "Anyone who guarantees that an AI assistant will recommend you is selling something they do not control." },
    { type: "h2", text: "What you control" },
    {
      type: "list",
      items: [
        {
          lead: "Whether the systems can read you.",
          text: "OpenAI says that sites which opt out of its OAI-SearchBot crawler [will not be shown in ChatGPT search answers](https://developers.openai.com/api/docs/bots), apart from plain navigational links. Perplexity [recommends allowing PerplexityBot](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) if you want to appear in its results. Ask your web team what your robots.txt file and firewall block today. This may have been decided for you by a default setting.",
        },
        {
          lead: "Whether you can keep your content out of training.",
          text: "OpenAI uses a separate crawler, GPTBot, for training, and you can block it while still allowing the search one. These are two decisions, and your legal team may have a view on the first.",
        },
        {
          lead: "What your own pages say.",
          text: "State plainly what you do, for whom, where, and how you differ. Many B2B sites cannot be summarised accurately because they never say. A person has the same trouble with them.",
        },
        {
          lead: "Whether your facts agree.",
          text: "If your website, your company profiles and your product documents describe three different businesses, a system reading all of them has no way to know which is right.",
        },
      ],
    },
    { type: "h2", text: "What you can influence" },
    {
      type: "p",
      text: "Assistants also draw on what other people publish about you: trade press, analysts, partners, review sites and forums. You can earn those mentions by having something worth writing about, and you can ask for errors to be corrected. You cannot write them yourself and expect it to last. Google advises that chasing [inauthentic mentions](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) is less helpful than it might seem.",
    },
    {
      type: "p",
      text: "The most useful thing to publish is what only your company knows, such as how you price, what goes wrong in projects like yours, or when a customer should choose a different kind of supplier. A general explainer that anyone could have written gives a system no reason to cite you in particular.",
    },
    { type: "h2", text: "Measure where you stand first" },
    {
      type: "p",
      text: "Take a baseline before you spend anything. You can do this yourself in a day or two.",
    },
    {
      type: "list",
      ordered: true,
      items: [
        { text: "Write down 20 questions a real buyer would ask, in their words. Your sales team already knows them. Leave out your company name in most of them." },
        { text: "Ask each question in the assistants your buyers use. Repeat it several times on different days, because the answer can vary." },
        { text: "Record four things each time: whether you were named, whether your site was cited, whether the description was right, and who else appeared." },
        { text: "Note which sources were cited. That list shows you where the answers come from in your market." },
        { text: "Repeat with the same questions each quarter, and compare counts." },
      ],
    },
    {
      type: "p",
      text: "Report the result as a count, such as \"named in 6 of 20 questions\", and keep the raw answers. Be careful with any single visibility score. It depends on which questions somebody chose, so ask to see them. For Google, Search Console [has a report](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) on how your site performs in its generative AI features.",
    },
    {
      type: "p",
      text: "Then tie it to the business. Ask new enquiries how they found you, and watch for visits that come from AI assistants. If neither moves over several quarters, being mentioned more often has not yet been worth much to you.",
    },
    { type: "h2", text: "What to be sceptical of" },
    {
      type: "list",
      items: [
        {
          lead: "Special files that promise visibility.",
          text: "Google says you [do not need to create AI text files or special markup](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) to appear in its search, including the AI features, because it does not use them. Other services may differ. Ask which one uses the file, and where it says so.",
        },
        {
          lead: "The claim that search basics no longer matter.",
          text: "Google says that optimising for its AI features [is still SEO](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). A page that cannot be crawled and indexed there is not eligible for its AI answers.",
        },
        {
          lead: "Percentages without a method.",
          text: "The [research paper that introduced the term GEO](https://arxiv.org/abs/2311.09735) reported visibility gains of up to 40% on its own test set, and found that results varied by subject. That is a finding from an experiment. It is not a forecast for your company.",
        },
        {
          lead: "Large volumes of generated articles.",
          text: "Google treats pages produced at scale mainly to manipulate its results or AI answers as [a breach of its spam policy](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). They also give your buyers nothing to read.",
        },
      ],
    },
    { type: "h2", text: "Is it worth doing now?" },
    {
      type: "p",
      text: "Fix access and accuracy whatever else you decide. Both are inexpensive, and both help ordinary search and human readers as well. Correcting a wrong description of your company matters even if only one buyer reads it.",
    },
    {
      type: "p",
      text: "Go further if your baseline shows that buyers' questions are being answered with your competitors in the list and you left out. If your customers come almost entirely through referrals and tenders, this can wait. Run the baseline again in six months, and spend the money somewhere else until then.",
    },
  ],
};
