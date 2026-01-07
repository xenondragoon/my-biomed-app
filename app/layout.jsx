// app/layout.jsx
import './globals.css'; // Ensure your global styles are imported

export const metadata = {
  title: 'BioMed Manager System',
  description: 'Biomedical Equipment Fault Management System',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* The "children" will be your Login, Signup, or Dashboard pages */}
        {children}
      </body>
    </html>
  );
}