const TermsandCondition = () => {
  return (
    <>
      <main className="bg-white text-black dark:bg-black dark:text-white min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <p className="mb-4 text-sm text-gray-500">Effective Date: July 15, 2024</p>

          <div className="w-full flex">
            <h1 className="text-3xl font-bold mb-6 text-orange-800 dark:text-orange-300">
              Terms and Conditions
            </h1>
          </div>

          <p className="mb-6 text-base leading-relaxed">
            Welcome to Open Door Expeditions Please read these Terms and Conditions ("Terms", "Terms of Service") carefully before using our website <a href="https://opendoorexpeditions.com" className="text-orange-600 underline">https://opendoorexpeditions.com</a>. By accessing or using the service, you agree to be bound by these terms. If you disagree with any part of the terms, you must discontinue use of the website.
          </p>

          {/* General Section */}
          <section className="pb-5">
            <h2 className="text-2xl font-semibold text-orange-700 dark:text-orange-300 mb-3">
              General
            </h2>
            <ul className="list-disc pl-5 space-y-4">
              <li>
                <p>
                  This website is owned and operated by <strong>open door expeditions </strong>, a company registered under the Companies Act, 2013 of India.
                </p>
              </li>
              <li>
                <p>
                  We reserve the right to change or modify these terms at any time. Any changes will be effective immediately upon posting. Your continued use of the website after changes signifies your acceptance of the updated terms.
                </p>
              </li>
            </ul>
          </section>

          {/* Use of Website */}
          <section className="pb-5">
            <h2 className="text-2xl font-semibold text-orange-700 dark:text-orange-300 mb-3">
              Use of the Website
            </h2>
            <ul className="list-disc pl-5 space-y-4">
              <li>
                <p>
                  You agree not to use the website for any purpose that is unlawful or prohibited by these Terms.
                </p>
              </li>
              <li>
                <p>
                  You may not use the website in a way that could harm, disable, or overburden our infrastructure.
                </p>
              </li>
            </ul>
          </section>

          {/* Intellectual Property */}
          <section className="pb-5">
            <h2 className="text-2xl font-semibold text-orange-700 dark:text-orange-300 mb-3">
              Intellectual Property
            </h2>
            <p>
              All content, design elements, logos, and trademarks displayed on this site are the exclusive property of open door expeditions Ltd. or its licensors and are protected under applicable copyright, trademark, and other laws.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section className="pb-5">
            <h2 className="text-2xl font-semibold text-orange-700 dark:text-orange-300 mb-3">
              Limitation of Liability
            </h2>
            <p>
              open door expeditions Ltd. shall not be held liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use the website or its content.
            </p>
          </section>

          {/* Governing Law */}
          <section className="pb-5">
            <h2 className="text-2xl font-semibold text-orange-700 dark:text-orange-300 mb-3">
              Governing Law
            </h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of India. Any disputes arising in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in [your city, e.g., New Delhi or Jaipur].
            </p>
          </section>

          {/* Contact Information */}
          <section className="pb-5">
            <h2 className="text-2xl font-semibold text-orange-700 dark:text-orange-300 mb-3">
              Contact Us
            </h2>
            <p>
              For any questions about these Terms, please contact us at:
            </p>
            <p className="mt-2">
              <strong>Email:</strong> support@opendoorexpeditions.com <br />
              <strong>Company:</strong> open door expeditions .
            </p>
          </section>
        </div>
      </main>
    </>
  );
};

export default TermsandCondition;
