
import { Button } from "@mui/material";
import heroImg from "../assets/hero-illustration.jpg"; 

import { Link } from "react-router-dom";


const Hero = () => {
  return (
    <section className=" hero">
      <div className="max-w-container mx-auto px-0">
        <div className="bg-[#fff0eb] p-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-foreground">
                  Revolutionize Hotel 
                  <span className="text-primary block text-[#f87144]">Front Desk Operations</span>
                </h1>
                <p className="text-lg lg:text-xl text-muted-text leading-relaxed max-w-2xl text-[#65758B]">
                  Streamline check-ins, secure guest access, and simplify your front desk with Entria — smart hotel check-in software built for modern hotels.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg bg-primary hover:bg-primary/90 btn !rounded-xl !px-[16px] !py-[8px] !font-[600] !capitalize " asChild>
                  <Link to="/dashboard">Schedule a Demo</Link>
                </Button>
                <Button variant="outline" size="lg" className="text-lg border-primary text-primary hover:bg-primary/10 
                !border !border-[#f87144] !rounded-xl !px-[16px] !py-[8px] !font-[600] !capitalize secondary ">
                  Read the Blog
                </Button>
              </div>

              <div className="content bg-[#fff0eb]">
                <div className="flex items-center gap-5">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                    <span>Free 14-day trial</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                    <span>No setup fees</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                    <span>Cancel anytime</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:order-first">
              <div className="luxury-card p-4 relative overflow-hidden">
                <img 
                  src={heroImg}
                  alt="Modern hotel front desk with digital check-in systems and friendly staff"
                  className="w-full h-auto rounded-xl shadow-lg"
                />
                <div className="absolute inset-4 bg-gradient-primary opacity-10 rounded-xl pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;