type ListProps = {
  title: string;
  description?: string;
};
type PaymentExamples = {
  title: string;
  listItems: { title: string; price: string }[];
};
type SubTitle = {
  title?: string;
  description?: string;
};
type ImmediateConsequences = {
  title: string;
  label: string;
  "sub-title": string;
};
type CommunicationBreaksDown = {
  title: string;
  description: string;
};

type NestedSection = {
  title?: string;
  listItems?: ListProps[];
  // maybe other props like bgColor? but in the example they are not provided; they likely inherit from parent or have defaults.
};

export type SectionProps = {
  title: string;
  description?: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  sub_title?: SubTitle;
  listItems?: ListProps[];
  "payment-examples"?: PaymentExamples;
  "immediate-consequences"?: ImmediateConsequences;
  "communication-breaks-down"?: CommunicationBreaksDown;
  "do's"?: {
    title: string;
    bgColor: string;
    textColor: string;
    borderColor: string;
    listItems: ListProps[];
  };
  "dont's"?: {
    title: string;
    bgColor: string;
    textColor: string;
    borderColor: string;
    listItems: ListProps[];
  };
  "best-practices"?: {
    title: string;
    bgColor: string;
    textColor: string;
    listItems: { title: string; listItems: { title: string }[] }[];
  };
  "platform-monitoring"?: {
    title: string;
    bgColor: string;
    textColor: string;
    sub_title?: SubTitle;
  };
  "late-arrival-policy"?: {
    title: string;
    listItems: ListProps[];
  };
  "no-refund-policy"?: {
    title: string;
    listItems: ListProps[];
  };
  "constant-absence-consequences"?: {
    title: string;
    listItems: ListProps[];
  };
  "commission-on-refunds"?: {
    title: string;
    listItems: ListProps[];
  };
  "refund-process"?: {
    title: string;
    listItems: ListProps[];
  };
  "key-responsibility"?: {
    title: string;
    description: string;
  };
  "personal-information"?: NestedSection;
  "educational-data"?: NestedSection;
  "students-parents"?: NestedSection;
  tutors?: NestedSection;
};
