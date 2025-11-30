import Header from "../components/Header";
import Hero from "../components/Hero";
import ArticleSection from "../components/ArticleSection";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        <Hero />

        <div className="max-w-container mx-auto px-15 py-10">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ArticleSection />
            </div>
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24">
                <Sidebar />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
