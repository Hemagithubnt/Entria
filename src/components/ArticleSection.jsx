
import receptionImage from "../assets/reception-desk.jpg"; 


const ArticleSection = () => {

  return (
    <article className="space-y-12">
      {/* Article Header */}
      <div className="space-y-4">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground leading-tight">
          Transform Your Hotel Front Desk: Complete Guide to Digital Solutions
        </h1>
        <p className="text-lg text-muted-text leading-relaxed">
          Discover how modern front desk software revolutionizes hotel operations, improves guest experience, and streamlines daily tasks for your team.
        </p>
        <div className="flex items-center space-x-4 text-sm text-muted-text">
          <span>Published on January 15, 2024</span>
          <span>•</span>
          <span>8 min read</span>
        </div>
      </div>

      {/* Main Article Content */}
      <section className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl text-foreground font-[700]">Common Front Desk Challenges Faced by Hotels</h2>
          
          <div className="rounded-2xl overflow-hidden shadow-md">
            <img 
              src={receptionImage} 
              alt="Busy hotel reception desk showing traditional check-in process with long queues"
              className="w-full h-64 object-cover"
            />
          </div>
          
          <p className="text-muted-text leading-relaxed">
            Long queues, manual guest logs, and security gaps are constant pain points for hotel staff. Traditional front desk operations often lead to frustrated guests and overwhelmed employees, especially during peak check-in times.
          </p>
          
          <div className="bg-card border border-[rgba(0,0,0,.3)] rounded-xl p-6 bg-[#fff0eb]">
            <h3 className="font-semibold text-foreground mb-4">Most Common Issues Include:</h3>
            <ul className="space-y-3 text-muted-text">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#f87144] rounded-full mt-2 flex-shrink-0"></div>
                <span>Slow manual check-ins causing guest delays and dissatisfaction</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#f87144] rounded-full mt-2 flex-shrink-0"></div>
                <span>Frequent data entry errors leading to booking conflicts</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#f87144] rounded-full mt-2 flex-shrink-0"></div>
                <span>Difficulty tracking guests and visitors for security purposes</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#f87144] rounded-full mt-2 flex-shrink-0"></div>
                <span>Inefficient communication between departments</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl text-foreground font-[700]">What is a Digital Hotel Check-in System?</h2>
        <div className="bg-gradient-soft rounded-2xl">
          <p className="text-muted-text leading-relaxed mb-1 text-[#65758B]">
            A digital check-in system moves the process online or automates it at the front desk, enabling contactless arrivals, identity verification, and better record keeping. This technology transforms the traditional hospitality experience into a streamlined, efficient process.
          </p>
          <p className="text-muted-text leading-relaxed text-[#65758B]">
            Modern systems integrate with property management software, offering real-time updates and comprehensive guest data management that enhances both operational efficiency and guest satisfaction.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl text-foreground font-[700]">Key Features of Modern Front Desk Software</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="premium-frame p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 bg-[#f87144] rounded-md shadow-xl shadow-[rgba(0,0,0,.5)] mt-2 flex-shrink-0"></div>
              </div>
              <h3 className="font-semibold text-foreground">Contactless Check-ins</h3>
            </div>
            <p className="text-muted-text text-sm text-[#65758B]">
              Enable guests to check in using their smartphones, reducing wait times and improving safety protocols.
            </p>
          </div>
          
          <div className="premium-frame p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                 <div className="w-5 h-5 bg-[#f87144] rounded-md shadow-xl shadow-[rgba(0,0,0,.5)] mt-2 flex-shrink-0"></div>
              </div>
              <h3 className="font-semibold text-foreground">Badge Printing & Notifications</h3>
            </div>
            <p className="text-muted-text text-sm text-[#65758B]">
              Automated badge generation and instant host notifications streamline the visitor management process.
            </p>
          </div>
          
          <div className="premium-frame p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
               <div className="w-5 h-5 bg-[#21C45D] rounded-md shadow-xl shadow-[rgba(0,0,0,.5)] mt-2 flex-shrink-0"></div>
              </div>
              <h3 className="font-semibold text-foreground">Dashboard & Analytics</h3>
            </div>
            <p className="text-muted-text text-sm text-[#65758B]">
              Comprehensive reporting tools provide insights into guest patterns and operational efficiency.
            </p>
          </div>
          
          <div className="premium-frame p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
              <div className="w-5 h-5 bg-[#F59F0A] rounded-md shadow-xl shadow-[rgba(0,0,0,.5)] mt-2 flex-shrink-0"></div>
              </div>
              <h3 className="font-semibold text-foreground">Advanced Security</h3>
            </div>
            <p className="text-muted-text text-sm text-[#65758B]">
              Multi-layer security protocols protect guest data while maintaining compliance with industry standards.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl text-foreground font-[700]">Best Hotel Front Desk Software Solutions Comparison</h2>
        <div className="luxury-card p-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary/5">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">Software</th>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">Best For</th>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">Rating</th>
                  <th className="text-left py-4 px-6 font-semibold text-foreground">Key Features</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-[rgba(0,0,0,.1)]">
                  <td className="py-4 px-6">
                    <div className="font-medium text-primary text-[#65758B]">Entria</div>
                  </td>
                  <td className="py-4 px-6 text-muted-text text-[#65758B]">Medium Hotels</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-1">
                      <span className="text-warning">⭐</span>
                      <span className="font-medium text-foreground text-[#21C45D]">4.7</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-muted-text text-[#65758B]">Contactless check-in, Real-time analytics</td>
                </tr>
                <tr className="border-t border-[rgba(0,0,0,.1)]">
                  <td className="py-4 px-6">
                    <div className="font-medium text-foreground text-[#65758B]">Competitor A</div>
                  </td>
                  <td className="py-4 px-6 text-muted-text text-[#65758B]">Large Chains</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-1">
                      <span className="text-warning">⭐</span>
                      <span className="font-medium text-foreground text-[#65758B]">4.4</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-muted-text text-[#65758B]">Enterprise features, Complex setup</td>
                </tr>
                <tr className="border-t border-[rgba(0,0,0,.1)]">
                  <td className="py-4 px-6">
                    <div className="font-medium text-foreground text-[#65758B]">Competitor B</div>
                  </td>
                  <td className="py-4 px-6 text-muted-text text-[#65758B]">Budget Hotels</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-1">
                      <span className="text-warning">⭐</span>
                      <span className="font-medium text-foreground text-[#65758B]">4.1</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-muted-text text-[#65758B]">Basic functionality, Limited support</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl text-foreground font-[700]">Frequently Asked Questions</h2>
        <div className="elegant-frame p-6">
          <div className="space-y-4">
            <details className="premium-frame overflow-hidden">
              <summary className="p-6 cursor-pointer font-medium text-foreground hover:bg-muted/20 transition-colors">
                How secure is Entria for guest data?
              </summary>
              <div className="px-6 pb-6 text-muted-text border-t border-[rgba(0,0,0,.1)] mt-2 text-[#65758B]">
                <p>We use industry-standard encryption and role-based access controls to protect guest data. Our platform is compliant with GDPR, CCPA, and other major data protection regulations. All data is encrypted both in transit and at rest, with regular security audits conducted by third-party specialists.</p>
              </div>
            </details>
            
            <details className="premium-frame overflow-hidden">
              <summary className="p-6 cursor-pointer font-medium text-foreground hover:bg-muted/20 transition-colors">
                Does it integrate with existing property management systems?
              </summary>
              <div className="px-6 pb-6 text-muted-text border-t border-[rgba(0,0,0,.1)] mt-2 text-[#65758B]">
                <p>Yes — Entria provides seamless API integrations with most popular PMS systems including Opera, Protel, and RMS. Our technical team assists with setup and ensures smooth data synchronization between systems.</p>
              </div>
            </details>
            
            <details className="premium-frame overflow-hidden transition-all duration-700">
              <summary className="p-6 cursor-pointer font-medium text-foreground hover:bg-muted/20  transition-all duration-700">
                What's the typical implementation timeline?
              </summary>
              <div className="px-6 pb-6 text-muted-text border-t border-[rgba(0,0,0,.1)] mt-2 text-[#65758B] transition-all duration-700">
                <p>Most hotels are up and running within 2-4 weeks. This includes system setup, staff training, and integration testing. We provide dedicated onboarding support and comprehensive training materials to ensure a smooth transition.</p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </article>
  );
};

export default ArticleSection;