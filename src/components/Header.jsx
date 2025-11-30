import { Button } from "@mui/material";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border rounded-t-xl border-[rgba(0,0,0,.2)] ">
      <div className="max-w-container  px-6 py-4 mx-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="text-2xl font-bold text-primary text-[#f87144]">
              Entria
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <a
                href="#features"
                className="text-muted-text hover:text-foreground transition-colors duration-base font-medium text-[#65758B] hover:text-[#000]"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-muted-text hover:text-foreground transition-colors duration-base font-medium text-[#65758B] hover:text-[#000]"
              >
                Pricing
              </a>
              <a
                href="#blog"
                className="text-muted-text hover:text-foreground transition-colors duration-base font-medium text-[#65758B] hover:text-[#000]"
              >
                Blog
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3 ">
            <Button
              variant="ghost"
              className="hidden sm:inline-flex primary !rounded-xl !px-[16px] !py-[8px] !font-[600] !capitalize  "
            >
              Sign In
            </Button>
            <Button className="btn  !rounded-xl !px-[16px] !py-[8px] !font-[600] !capitalize">
              <Link to="/dashboard">Request Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
