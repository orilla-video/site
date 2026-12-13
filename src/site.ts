export const title = "Orilla | Self-hosted video platform for apps and teams";
export const description = "Host video on your own infrastructure with Orilla. Upload and encode files, stream adaptive HLS, embed a player and track playback through the dashboard or API.";
export const repository = "https://github.com/orilla-video/orilla";
export const docs = new URL(import.meta.env.PUBLIC_DOCS_URL || "http://127.0.0.1:5181").origin;

export const questions = [
  {
    question: "What is Orilla Core?",
    answer: "Orilla Core is an open-source platform for hosting on-demand video and audio. It uses FFmpeg to encode uploads for adaptive HTTP Live Streaming (HLS). Core is licensed under AGPL-3.0-only. The TypeScript SDK and player use the MIT license.",
    label: "Read the source and licenses",
    url: repository + "#licensing",
  },
  {
    question: "Can I use Orilla without deploying a server?",
    answer: "Yes, if your team already runs Orilla. Ask an administrator for the address of your workspace and an invitation. From there you can upload, organize and share files in your browser.",
    label: "Upload your first video",
    url: docs + "/dashboard-guide/",
  },
  {
    question: "How do I embed video in my application?",
    answer: "Use the API or TypeScript SDK on your server to import a video. Once it is ready, embed the player with React, HTML or an iframe. For restricted videos, issue signed playback tokens from your backend.",
    label: "Follow the API quickstart",
    url: docs + "/quickstart/",
  },
  {
    question: "What does a self-hosted deployment include?",
    answer: "The Docker Compose stack runs the dashboard, API, gateway, video and webhook workers, PostgreSQL and SeaweedFS storage. Your team manages capacity, backups and updates.",
    label: "Deploy with Docker Compose",
    url: docs + "/deployment/",
  },
  {
    question: "How large can an upload be?",
    answer: "A video or audio file can be up to 5 GiB and two hours long. Output resolution depends on the source file and your encoding settings.",
    label: "Check formats and limits",
    url: docs + "/reference/limits/",
  },
];

export function structuredData(home: string) {
  const project = home + "#core";
  const site = home + "#website";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": site,
        name: "Orilla",
        url: home,
        inLanguage: "en",
      },
      {
        "@type": "SoftwareSourceCode",
        "@id": project,
        name: "Orilla Core",
        url: home,
        description,
        codeRepository: repository,
        license: repository + "/blob/main/LICENSE",
        programmingLanguage: "TypeScript",
        subjectOf: { "@type": "WebSite", url: docs + "/" },
      },
      {
        "@type": "WebPage",
        "@id": home + "#page",
        name: title,
        description,
        url: home,
        inLanguage: "en",
        isPartOf: { "@id": site },
        mainEntity: { "@id": project },
        image: home + "social-card.png",
        hasPart: {
          "@type": "FAQPage",
          "@id": home + "#faq",
          mainEntity: questions.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        },
      },
    ],
  };
}
