import { Link } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <LayoutDashboard className="size-5" />
            </div>
            TeamSync
          </Link>
        </div>
      </header>
      <div className="container mx-auto px-4 md:px-6 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight mb-8">Privacy Policy</h1>
        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-muted-foreground">
          <p className="text-lg">Last updated: January 2025</p>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, including:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Account information: name, email address, and profile picture</li>
              <li>Workspace data: workspace names, descriptions, and project content</li>
              <li>Task data: titles, descriptions, status, priorities, and assignments</li>
              <li>Authentication data: Google OAuth credentials when you sign in with Google</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">2. How We Use Your Information</h2>
            <p>We use the collected information to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Provide, maintain, and improve the Platform</li>
              <li>Authenticate your identity and authorize access</li>
              <li>Facilitate collaboration within your workspaces</li>
              <li>Send you technical notices and support messages</li>
              <li>Detect, prevent, and address fraudulent or abusive activity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">3. Data Sharing and Disclosure</h2>
            <p>
              We do not sell your personal information. We may share your information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>With your consent or at your direction</li>
              <li>With service providers who assist in operating the Platform</li>
              <li>To comply with legal obligations or protect our rights</li>
              <li>In connection with a merger, acquisition, or sale of assets</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">4. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the internet is 100% secure. We use industry-standard encryption and security practices.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">5. Data Retention</h2>
            <p>
              We retain your personal information for as long as your account is active or as needed to provide you services. You can request deletion of your data by contacting us. We will delete your data within 30 days of your request.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">6. Cookies</h2>
            <p>
              We use cookies and similar tracking technologies to maintain your session and enhance your experience. Session cookies are used for authentication and are required for the Platform to function. We do not use third-party tracking cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">7. Third-Party Services</h2>
            <p>
              The Platform uses Google OAuth for authentication. When you sign in with Google, Google shares your name, email, and profile picture with us. We do not receive or store your Google password. Please refer to Google's Privacy Policy for more information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">8. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Access your personal data held by us</li>
              <li>Correct any inaccurate data</li>
              <li>Delete your data and account</li>
              <li>Object to or restrict processing of your data</li>
              <li>Export your data in a portable format</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by updating the date at the top of this page. Your continued use of the Platform after changes constitutes acceptance of the new policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">10. Contact</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us through the Platform.
            </p>
          </section>
        </div>
      </div>

    </div>
  );
}

export default PrivacyPolicy;
