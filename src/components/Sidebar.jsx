import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  TextField,
  Divider,
  Chip,
  Box,
} from "@mui/material";
import {
  TrendingUp,
  Shield,
  Clock,
  Users,
  ChevronRight,
  Star,
  Calendar,
  Award,
  CheckCircle, // for bullet icons if needed
} from "lucide-react";

const Sidebar = () => {
  return (
    <Box display="flex" flexDirection="column" gap={3}>
      {/* ✅ Try Entria Card */}
      <Card
        sx={{
          boxShadow: 3,
          border: "1px solid rgba(0,0,0,0.1)",
          backgroundColor: "#fff0eb",
        }}
      >
        <CardHeader
          title={
            <Box display="flex" alignItems="center" gap={1}>
              <Award size={18} color="#f87144" /> {/* Icon */}
              <Typography variant="h6">Try Entria Free</Typography>
              <Chip label="Free Demo" size="small" color="warning" sx={{ ml: "auto" }} />
            </Box>
          }
          subheader={
            <Typography variant="body2" color="text.secondary">
              Start your 14-day free trial or schedule a personalized demo to
              see how Entria transforms your front desk operations.
            </Typography>
          }
        />
        <CardContent>
          <Box mb={2}>
            <TextField
              fullWidth
              label="Business Email"
              placeholder="you@hotel.com"
              variant="outlined"
              size="small"
            />
          </Box>
          <Box mb={2}>
            <TextField
              fullWidth
              label="Hotel Name"
              placeholder="Your Hotel Name"
              variant="outlined"
              size="small"
            />
          </Box>
         <Button
              variant="ghost"
              className="hidden sm:inline-flex btn !rounded-xl !px-[16px] !py-[8px] !font-[600] !capitalize w-full "
            >
              Request Demo
            </Button>

          <Box display="flex" justifyContent="center" gap={3} mt={2} color="text.secondary" fontSize="0.75rem">
            <Box display="flex" alignItems="center" gap={0.5}>
              <Box sx={{ width: 8, height: 8, bgcolor: "success.main", borderRadius: "50%" }} />
              No credit card
            </Box>
            <Box display="flex" alignItems="center" gap={0.5}>
              <Box sx={{ width: 8, height: 8, bgcolor: "success.main", borderRadius: "50%" }} />
              14-day free trial
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Quick Navigation */}
      <Card sx={{ boxShadow: 1 }}>
        <CardHeader title="Quick Navigation" />
        <CardContent>
          {[
            { href: "#features", label: "Features Overview" },
            { href: "#pricing", label: "Pricing Plans" },
            { href: "#integrations", label: "Integrations" },
            { href: "#support", label: "Customer Support" },
          ].map((item) => (
            <Button
              key={item.href}
              href={item.href}
              fullWidth
              sx={{
                justifyContent: "space-between",
                textTransform: "none",
                color: "text.secondary",
                "&:hover": { bgcolor: "action.hover" },
              }}
            >
              {item.label}
              <ChevronRight size={16} />
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* ✅ Why Choose Entria with Star Icon + Chip */}
      <Card sx={{ boxShadow: 1 }}>
        <CardHeader
          title={
            <Box display="flex" alignItems="center" gap={1}>
              <Star size={18} color="#f59e0b" /> {/* Icon */}
              <Typography variant="h6">Why Choose Entria?</Typography>
              <Chip size="small" color="success" label="Top Rated" />
            </Box>
          }
        />
        <CardContent>
          {/* Each Benefit with Icon + Title */}
          {[
            {
              icon: <TrendingUp size={18} color="#1976d2" />,
              title: "50% Faster Check-ins",
              desc: "Reduce guest wait times significantly",
            },
            {
              icon: <Shield size={18} color="green" />,
              title: "Enterprise Security",
              desc: "Bank-level encryption & compliance",
            },
            {
              icon: <Clock size={18} color="orange" />,
              title: "24/7 Support",
              desc: "Round-the-clock assistance",
            },
            {
              icon: <Users size={18} color="purple" />,
              title: "Easy Integration",
              desc: "Works with existing systems",
            },
          ].map((item, i) => (
            <Box key={i} display="flex" alignItems="flex-start" gap={2} mb={2}>
              {/* ✅ Larger Icon directly as bullet */}
              {item.icon}
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">
                  {item.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {item.desc}
                </Typography>
              </Box>
            </Box>
          ))}
        </CardContent>
      </Card>

      {/* ✅ Customer Testimonial with Real Image */}
      <Card>
        <CardContent>
          <Box display="flex" gap={0.5} mb={1}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={16} color="#FFC107" fill="#FFC107" />
            ))}
          </Box>
          <Typography variant="body2" color="text.secondary" mb={2} fontStyle="italic">
            "Entria transformed our front desk operations. Check-in times
            dropped by 60% and guest satisfaction scores increased
            significantly."
          </Typography>
          <Box display="flex" gap={1} alignItems="center">
            <Box
              component="img"
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Sarah Mitchell"
              sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <Box>
              <Typography variant="caption" fontWeight="bold">
                Sarah Mitchell
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block">
                GM, Grand Plaza Hotel
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Latest Updates */}
      <Card sx={{ boxShadow: 1 }}>
        <CardHeader
          title={
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="h6">Latest Updates</Typography>
              <Chip size="small" label="New" color="secondary" />
            </Box>
          }
        />
        <CardContent>
          <Typography variant="subtitle2">Mobile App 2.0 Released</Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            Enhanced mobile check-in experience with biometric authentication.
          </Typography>
          <Typography variant="caption" color="text.secondary">
            January 10, 2024
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="subtitle2">New PMS Integrations</Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            Now supporting 15+ additional property management systems.
          </Typography>
          <Typography variant="caption" color="text.secondary">
            January 5, 2024
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Sidebar;
