export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
}

export const blogs: BlogPost[] = [
  {
    id: "first-post",
    title: "My Very First Blog",
    summary: "This is a summary of my first blog.",
    content: "Hello world! I am building a Next.js app from scratch. It is very fun."
  },
  {
    id: "second-post",
    title: "Learning About Routing",
    summary: "How to move from page to page.",
    content: "Next.js makes it easy to create new pages. You just make a new folder!"
  }
];