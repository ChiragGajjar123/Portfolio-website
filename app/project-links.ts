export const projectLinks = {
  expense: {
    live: 'https://expense-tracker-app-react-node-expr.vercel.app',
    repos: [
      { label: 'FE Repo', url: 'https://github.com/ChiragGajjar123/Expense-Tracker-App---React---Node---Express---mongoDB' },
      { label: 'BE Repo', url: 'https://github.com/ChiragGajjar123/Expense-Tracker-Node-Express-Backend' },
    ],
  },
  salesmate: { live: 'https://www.salesmate.io', repos: [] },
  'cook-boardman': { live: 'https://www.cookandboardman.com', repos: [] },
  subliblanks: { live: 'https://subliblanks.com', repos: [] },
} as const

export type ProjectId = keyof typeof projectLinks
