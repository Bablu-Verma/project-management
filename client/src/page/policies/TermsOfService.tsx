import { Link } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";

function TermsOfService() {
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
        <h1 className="text-4xl font-bold tracking-tight mb-8">Terms of Service</h1>
        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-muted-foreground">
          <p className="text-lg">Last updated: January 2025</p>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing or using TeamSync ("the Platform"), you agree to be bound by these Terms of Service. If you do not agree, you may not use the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">2. Description of Service</h2>
            <p>
              TeamSync is a project management platform that allows users to create workspaces, manage projects, assign tasks, and collaborate with team members. The Platform is provided on an "as is" and "as available" basis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">3. User Accounts</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">4. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Use the Platform for any unlawful purpose</li>
              <li>Attempt to gain unauthorized access to any part of the Platform</li>
              <li>Interfere with or disrupt the Platform or servers</li>
              <li>Upload malicious code or content</li>
              <li>Violate the intellectual property rights of others</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">5. Intellectual Property</h2>
            <p>
              The Platform and its original content, features, and functionality are owned by TeamSync and are protected by international copyright, trademark, and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">6. Limitation of Liability</h2>
            <p>
              TeamSync shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of the Platform. In no event shall our total liability exceed the amount paid by you to access the Platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">7. Termination</h2>
            <p>
              We reserve the right to terminate or suspend your account at any time, without prior notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">8. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. We will notify users of any changes by updating the date at the top of this page. Your continued use of the Platform after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">9. Contact</h2>
            <p>
              If you have any questions about these Terms, please contact us through the Platform.
            </p>
          </section>
        </div>
      </div>

    </div>
  );
}

export default TermsOfService;
