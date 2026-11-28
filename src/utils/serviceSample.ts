/**
 * Placeholder content for the optional sections of a service page, so the
 * template can be reviewed before the real copy is written in Sanity.
 *
 * Only reachable in development, at `/service/<slug>-sample` — see
 * `getStaticPaths` in `pages/service/[slug].astro`. Every field a service
 * already has in Sanity wins; this only fills what is empty. None of this is
 * approved copy. Delete the file, and the two lines that use it, once all
 * four services are filled in.
 */
type Sampleable = {
  symptoms?: string[] | null;
  outcomes?: unknown[] | null;
  phases?: unknown[] | null;
  timeline?: string | null;
  involvement?: string | null;
  idealFit?: string | null;
  testimonial?: { quote?: string | null } | null;
  faqs?: unknown[] | null;
};

const filled = (list?: unknown[] | null) => !!list && list.length > 0;

export function withSample<T extends Sampleable>(service: T): T {
  return {
    ...service,
    symptoms: filled(service.symptoms)
      ? service.symptoms
      : [
          "[Sample] Your team describes the organisation five different ways.",
          "[Sample] The brand no longer matches the work you actually do.",
          "[Sample] A new strategy or leader needs everyone pointed the same way.",
          "[Sample] Funders and partners don't see what sets you apart.",
        ],
    outcomes: filled(service.outcomes)
      ? service.outcomes
      : [
          {
            _key: "sample-1",
            title: "[Sample] One direction",
            text: "Leadership, staff and board share a single account of where the organisation is going.",
          },
          {
            _key: "sample-2",
            title: "[Sample] One story",
            text: "A clear position every audience can repeat, from a grant application to a hallway conversation.",
          },
          {
            _key: "sample-3",
            title: "[Sample] One standard",
            text: "Every touchpoint is held to the same level of clarity and care.",
          },
        ],
    phases: filled(service.phases)
      ? service.phases
      : [
          {
            _key: "sample-1",
            title: "[Sample] Listen",
            text: "Interviews, audits and a working session to understand the organisation as it is today.",
          },
          {
            _key: "sample-2",
            title: "[Sample] Define",
            text: "We turn what we heard into a direction your leadership can agree on.",
          },
          {
            _key: "sample-3",
            title: "[Sample] Make",
            text: "The direction becomes real work, reviewed with you in rounds.",
          },
          {
            _key: "sample-4",
            title: "[Sample] Hand over",
            text: "Guidelines, files and training, so your team can carry it forward.",
          },
        ],
    timeline: service.timeline ?? "[Sample] 8–12 weeks",
    involvement:
      service.involvement ??
      "[Sample] A core team of three to five, with leadership at each review.",
    idealFit:
      service.idealFit ??
      "[Sample] Purpose-driven organisations at a point of change.",
    testimonial: service.testimonial?.quote
      ? service.testimonial
      : {
          quote:
            "[Sample] They helped us say in one sentence what used to take us a whole meeting.",
          name: "Client name",
          role: "Title, Organisation",
        },
    faqs: filled(service.faqs)
      ? service.faqs
      : [
          {
            _key: "sample-1",
            question: "[Sample] Can we start with just this service?",
            answer: "Yes. Each service stands on its own, and we will tell you if another needs to come first.",
          },
          {
            _key: "sample-2",
            question: "[Sample] How much of our team's time does it take?",
            answer: "Plan for a kickoff session, a handful of interviews and a review every week or two.",
          },
          {
            _key: "sample-3",
            question: "[Sample] What do we walk away with?",
            answer: "Everything listed above, as files and documents your team owns and can use without us.",
          },
        ],
  } as T;
}
