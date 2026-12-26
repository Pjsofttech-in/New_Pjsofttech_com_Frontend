import Page from "../../components/Services/IncomeExpensesManagementSystem";

export const metadata = {
  title: {
    absolute: 'Income & Expenses Management Software | PJSoftTech',
  },
  description: 'Track institutional income, daily expenses, ledgers, invoices, and financial analytics in real time with PJSoftTech.',
  alternates: {
    canonical: '/income-expenses-management-system',
    languages: {
      "en-IN": 'https://www.pjsofttech.com/income-expenses-management-system',
      en: 'https://www.pjsofttech.com/income-expenses-management-system',
      "x-default": 'https://www.pjsofttech.com/income-expenses-management-system',
    },
  },
  openGraph: {
    type: "website",
    siteName: "PJSoftTech",
    title: 'Income & Expenses Management Software | PJSoftTech',
    description: 'Track institutional income, daily expenses, ledgers, invoices, and financial analytics in real time with PJSoftTech.',
    url: 'https://www.pjsofttech.com/income-expenses-management-system',
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: 'Income & Expenses Management Software | PJSoftTech' }],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Income & Expenses Management Software | PJSoftTech',
    description: 'Track institutional income, daily expenses, ledgers, invoices, and financial analytics in real time with PJSoftTech.',
    images: ["/og-image.jpg"],
  },
};

export default function IncomeExpensesManagementSystemPage() {
  return <Page />;
}
