import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@/hooks/useActor";
import {
  ArrowUp,
  Car,
  CheckCircle,
  ChevronRight,
  Clock,
  Facebook,
  Instagram,
  Leaf,
  Loader2,
  MapPin,
  Menu,
  Package,
  Phone,
  Star,
  Twitter,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Types ───────────────────────────────────────────────────────────────────
interface BookingForm {
  guestName: string;
  phoneNumber: string;
  date: string;
  time: string;
  partySize: string;
  specialRequests: string;
}

interface ContactForm {
  senderName: string;
  phone: string;
  message: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const DISHES = [
  {
    name: "Masala Papad",
    description: "Crispy spiced papad with fresh toppings & chutneys",
    price: "₹60",
    image: "/assets/generated/dish-masala-papad.dim_600x400.jpg",
    badge: "Popular",
    veg: true,
  },
  {
    name: "Pizza",
    description: "Masala-infused pizza with fresh Indian toppings",
    price: "₹180",
    image: "/assets/generated/dish-pizza.dim_600x400.jpg",
    badge: "Favourite",
    veg: true,
  },
  {
    name: "Butter Chapatti",
    description: "Soft homemade chapatti with rich golden butter",
    price: "₹30",
    image: "/assets/generated/dish-butter-chapatti.dim_600x400.jpg",
    badge: "Classic",
    veg: true,
  },
  {
    name: "Paper Plain Dosa",
    description: "Thin crispy dosa with coconut chutney & sambar",
    price: "₹90",
    image: "/assets/generated/dish-dosa.dim_600x400.jpg",
    badge: "Crispy",
    veg: true,
  },
  {
    name: "Chicken Tikka Masala",
    description: "Tender chicken in a rich, aromatic tomato-cream gravy",
    price: "₹260",
    image: "/assets/generated/dish-chicken-tikka.dim_600x400.jpg",
    badge: "Chef's Pick",
    veg: false,
  },
  {
    name: "Paneer Pathiyala",
    description: "Paneer in a creamy, spiced Pathiyala-style gravy",
    price: "₹220",
    image: "/assets/generated/dish-paneer-pathiyala.dim_600x400.jpg",
    badge: "Signature",
    veg: true,
  },
  {
    name: "Kaju Curry",
    description: "Whole cashews simmered in a golden, creamy cashew sauce",
    price: "₹240",
    image: "/assets/generated/dish-kaju-curry.dim_600x400.jpg",
    badge: "Rich",
    veg: true,
  },
];

const SERVICES = [
  {
    icon: Users,
    title: "Family Dining",
    description:
      "Comfortable, spacious seating designed for families of all sizes with a welcoming atmosphere.",
  },
  {
    icon: Star,
    title: "Party Hall",
    description:
      "Fully decorated hall perfect for birthdays, weddings, corporate events & celebrations.",
  },
  {
    icon: Leaf,
    title: "Garden Seating",
    description:
      "Relax in our lush open-air garden setting with cool breezes and natural greenery.",
  },
  {
    icon: Zap,
    title: "Fast Service",
    description:
      "Quick and efficient service that never compromises on the quality of your meal.",
  },
  {
    icon: Car,
    title: "Drive-Through",
    description:
      "Convenient drive-through ordering — enjoy our flavours without leaving your car.",
  },
  {
    icon: Package,
    title: "No-Contact Delivery",
    description:
      "Safe, hygienic home delivery right to your doorstep, fresh and on time.",
  },
];

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/gallery-garden.dim_800x600.jpg",
    label: "Garden Seating",
  },
  {
    src: "/assets/generated/gallery-interior.dim_800x600.jpg",
    label: "Restaurant Interior",
  },
  {
    src: "/assets/generated/gallery-food-spread.dim_800x600.jpg",
    label: "Food Spread",
  },
  {
    src: "/assets/generated/gallery-party-hall.dim_800x600.jpg",
    label: "Party Hall",
  },
];

const REVIEWS = [
  {
    name: "Ravi Patel",
    rating: 5,
    text: "Amazing food and atmosphere! The Chicken Tikka Masala was absolutely divine. Perfect place for family dinners.",
    date: "January 2026",
  },
  {
    name: "Priya Shah",
    rating: 5,
    text: "Love the garden seating! So peaceful and the service was incredibly fast. Will definitely come back.",
    date: "February 2026",
  },
  {
    name: "Amit Kumar",
    rating: 4,
    text: "Best Paneer Pathiyala I've had in Gujarat! The staff is very friendly and the ambiance is wonderful.",
    date: "December 2025",
  },
  {
    name: "Sunita Mehta",
    rating: 5,
    text: "Perfect party hall for my daughter's birthday. Great food, beautiful decoration and very reasonable prices.",
    date: "March 2026",
  },
];

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
  "9:00 PM",
  "10:00 PM",
];

// ─── useIntersectionObserver ─────────────────────────────────────────────────
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// ─── StarRating ──────────────────────────────────────────────────────────────
const STAR_INDICES = [0, 1, 2, 3, 4];
function StarRating({ count, total = 5 }: { count: number; total?: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_INDICES.slice(0, total).map((i) => (
        <Star
          key={i}
          size={16}
          className={
            i < count
              ? "fill-[oklch(0.75_0.15_80)] text-[oklch(0.75_0.15_80)]"
              : "text-gray-300"
          }
        />
      ))}
    </div>
  );
}

// ─── SectionHeading ──────────────────────────────────────────────────────────
function SectionHeading({
  title,
  subtitle,
}: { title: string; subtitle?: string }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="fade-in text-center mb-12">
      <h2
        className="text-3xl md:text-4xl font-bold mb-3"
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          color: "var(--forest-green)",
        }}
      >
        {title}
      </h2>
      <div className="section-divider" />
      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── BookingModal ────────────────────────────────────────────────────────────
function BookingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { actor } = useActor();
  const [form, setForm] = useState<BookingForm>({
    guestName: "",
    phoneNumber: "",
    date: "",
    time: "",
    partySize: "2",
    specialRequests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState<bigint | null>(null);

  const handleChange = useCallback(
    (field: keyof BookingForm, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Connection unavailable. Please try again.");
      return;
    }
    if (
      !form.guestName ||
      !form.phoneNumber ||
      !form.date ||
      !form.time ||
      !form.partySize
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      const dateMs = new Date(form.date).getTime();
      const dateTime = BigInt(dateMs) * 1_000_000n;
      const partySize = BigInt(Number.parseInt(form.partySize, 10));
      const specialRequests = form.specialRequests.trim() || null;

      const id = await actor.makeBooking(
        form.guestName,
        form.phoneNumber,
        dateTime,
        form.time,
        partySize,
        specialRequests,
      );
      setBookingId(id);
    } catch {
      toast.error("Booking failed. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setBookingId(null);
    setForm({
      guestName: "",
      phoneNumber: "",
      date: "",
      time: "",
      partySize: "2",
      specialRequests: "",
    });
    onClose();
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className="max-w-lg w-full max-h-[90vh] overflow-y-auto"
        data-ocid="booking.dialog"
      >
        <DialogHeader>
          <DialogTitle
            className="text-2xl font-bold"
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              color: "var(--forest-green)",
            }}
          >
            Reserve Your Table
          </DialogTitle>
        </DialogHeader>

        {bookingId !== null ? (
          <div
            className="flex flex-col items-center gap-4 py-8 text-center"
            data-ocid="booking.success_state"
          >
            <CheckCircle size={56} className="text-[oklch(0.55_0.14_150)]" />
            <h3 className="text-xl font-bold text-[oklch(0.3_0.1_150)]">
              Booking Confirmed!
            </h3>
            <p className="text-muted-foreground">
              Your table has been reserved. Booking ID:{" "}
              <strong className="text-[oklch(0.3_0.1_150)]">
                #{bookingId.toString()}
              </strong>
            </p>
            <p className="text-sm text-muted-foreground">
              We look forward to welcoming you at Zaika Garden Restaurant.
            </p>
            <Button
              onClick={handleClose}
              className="mt-2"
              style={{
                background: "var(--forest-green)",
                color: "var(--cream)",
              }}
              data-ocid="booking.close_button"
            >
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="booking-name">Guest Name *</Label>
                <Input
                  id="booking-name"
                  placeholder="Your full name"
                  value={form.guestName}
                  onChange={(e) => handleChange("guestName", e.target.value)}
                  required
                  data-ocid="booking.name_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="booking-phone">Phone Number *</Label>
                <Input
                  id="booking-phone"
                  type="tel"
                  placeholder="09427952525"
                  value={form.phoneNumber}
                  onChange={(e) => handleChange("phoneNumber", e.target.value)}
                  required
                  data-ocid="booking.phone_input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="booking-date">Date *</Label>
                <Input
                  id="booking-date"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={(e) => handleChange("date", e.target.value)}
                  required
                  data-ocid="booking.date_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="booking-time">Time *</Label>
                <Select
                  value={form.time}
                  onValueChange={(v) => handleChange("time", v)}
                >
                  <SelectTrigger
                    id="booking-time"
                    data-ocid="booking.time_select"
                  >
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="booking-party">Party Size *</Label>
              <Input
                id="booking-party"
                type="number"
                min={1}
                max={20}
                placeholder="Number of guests"
                value={form.partySize}
                onChange={(e) => handleChange("partySize", e.target.value)}
                required
                data-ocid="booking.party_size_input"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="booking-requests">
                Special Requests (optional)
              </Label>
              <Textarea
                id="booking-requests"
                placeholder="Any dietary requirements, celebrations, or special arrangements..."
                value={form.specialRequests}
                onChange={(e) =>
                  handleChange("specialRequests", e.target.value)
                }
                rows={3}
                data-ocid="booking.requests_textarea"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="flex-1"
                data-ocid="booking.close_button"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 font-semibold"
                style={{
                  background: "var(--forest-green)",
                  color: "var(--cream)",
                }}
                disabled={isSubmitting}
                data-ocid="booking.submit_button"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Booking…
                  </>
                ) : (
                  "Confirm Booking"
                )}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar({ onBookTable }: { onBookTable: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "navbar-solid" : "navbar-transparent"
      }`}
      data-ocid="nav.section"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.75_0.15_80)] rounded"
            aria-label="Zaika Garden Restaurant - Home"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[oklch(0.75_0.15_80)] shadow-gold">
              <Leaf size={18} className="text-[oklch(0.22_0.09_150)]" />
            </div>
            <div className="hidden sm:block">
              <span
                className="block text-lg font-bold leading-tight text-white"
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                Zaika Garden
              </span>
              <span className="block text-[10px] tracking-widest text-[oklch(0.85_0.1_80)] uppercase">
                Restaurant
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-white/90 hover:text-[oklch(0.85_0.12_80)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.75_0.15_80)] rounded px-1"
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Button
              onClick={onBookTable}
              size="sm"
              className="hidden sm:flex font-semibold shadow-gold"
              style={{
                background: "var(--gold)",
                color: "var(--forest-green-dark)",
              }}
              data-ocid="nav.book_table_button"
            >
              Book Table
            </Button>
            <button
              type="button"
              className="lg:hidden p-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.75_0.15_80)] rounded"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              data-ocid="nav.toggle"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t"
          style={{
            background: "var(--forest-green-dark)",
            borderColor: "oklch(0.4 0.08 150)",
          }}
        >
          <nav
            className="container mx-auto px-4 py-4 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left py-2.5 px-3 text-white/90 hover:text-[oklch(0.85_0.12_80)] hover:bg-white/5 rounded transition-colors text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.75_0.15_80)]"
                data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => {
                setMobileOpen(false);
                onBookTable();
              }}
              className="mt-2 font-semibold"
              style={{
                background: "var(--gold)",
                color: "var(--forest-green-dark)",
              }}
              data-ocid="nav.mobile.book_table_button"
            >
              Book a Table
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

// ─── HeroSection ─────────────────────────────────────────────────────────────
function HeroSection({ onBookTable }: { onBookTable: () => void }) {
  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background */}
      <img
        src="/assets/generated/hero-bg.dim_1600x900.jpg"
        alt="Zaika Garden Restaurant ambiance"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.15 0.07 150 / 0.88) 0%, oklch(0.2 0.06 150 / 0.75) 50%, oklch(0.12 0.05 50 / 0.82) 100%)",
        }}
      />

      {/* Decorative circles */}
      <div
        className="absolute top-1/4 left-8 w-40 h-40 rounded-full opacity-10 blur-3xl"
        style={{ background: "var(--gold)" }}
      />
      <div
        className="absolute bottom-1/4 right-8 w-56 h-56 rounded-full opacity-8 blur-3xl"
        style={{ background: "var(--forest-green-light)" }}
      />

      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Tag line */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[oklch(0.75_0.15_80/0.5)] bg-[oklch(0.75_0.15_80/0.12)] backdrop-blur-sm mb-6 animate-fade-up">
          <Leaf size={14} className="text-[oklch(0.85_0.12_80)]" />
          <span className="text-[oklch(0.88_0.1_85)] text-xs tracking-widest font-medium uppercase">
            Garden Dining • Palanpur
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            color: "var(--gold)",
            textShadow: "0 2px 20px oklch(0.2 0.06 150 / 0.5)",
          }}
        >
          Zaika Garden
          <br />
          <span className="text-white">Restaurant</span>
        </h1>

        <p
          className="text-lg md:text-xl font-semibold mb-3"
          style={{ color: "var(--gold-light)" }}
        >
          Best Family Restaurant in Palanpur
        </p>

        <p className="text-white/80 text-sm md:text-base mb-10 tracking-wide">
          Authentic Indian Cuisine &nbsp;•&nbsp; Garden Ambiance &nbsp;•&nbsp;
          Family Dining
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={() => handleScroll("menu")}
            className="w-full sm:w-auto px-8 py-3 text-base font-semibold border-2 border-[oklch(0.75_0.15_80)] text-[oklch(0.75_0.15_80)] bg-transparent hover:bg-[oklch(0.75_0.15_80/0.15)] transition-all"
            variant="outline"
            style={{ borderColor: "var(--gold)", color: "var(--gold)" }}
            data-ocid="hero.view_menu_button"
          >
            View Menu
            <ChevronRight size={18} className="ml-1" />
          </Button>
          <Button
            size="lg"
            onClick={onBookTable}
            className="w-full sm:w-auto px-8 py-3 text-base font-bold shadow-gold"
            style={{
              background: "var(--gold)",
              color: "var(--forest-green-dark)",
            }}
            data-ocid="hero.book_table_button"
          >
            Book a Table
          </Button>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { value: "4.2★", label: "Rating" },
            { value: "1500+", label: "Reviews" },
            { value: "₹200–400", label: "Per Person" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="py-3 px-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20"
            >
              <div
                className="text-lg font-bold"
                style={{
                  color: "var(--gold)",
                  fontFamily: '"Playfair Display", Georgia, serif',
                }}
              >
                {stat.value}
              </div>
              <div className="text-white/70 text-xs mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-0.5 h-8 bg-white/30 rounded" />
      </div>
    </section>
  );
}

// ─── AboutSection ─────────────────────────────────────────────────────────────
function AboutSection() {
  const imgRef = useFadeIn();
  const textRef = useFadeIn();

  return (
    <section
      id="about"
      className="py-20 md:py-28"
      style={{ background: "var(--cream)" }}
      data-ocid="about.section"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div ref={imgRef} className="fade-in relative">
            <div className="relative rounded-2xl overflow-hidden shadow-forest aspect-[4/3]">
              <img
                src="/assets/generated/gallery-garden.dim_800x600.jpg"
                alt="Zaika Garden outdoor seating area"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 60%, oklch(0.22 0.09 150 / 0.4))",
                }}
              />
            </div>
            {/* Floating badge */}
            <div
              className="absolute -bottom-5 -right-5 w-32 h-32 rounded-full flex flex-col items-center justify-center border-4 border-white shadow-gold"
              style={{ background: "var(--gold)" }}
            >
              <span
                className="text-2xl font-bold leading-none"
                style={{
                  color: "var(--forest-green-dark)",
                  fontFamily: '"Playfair Display", Georgia, serif',
                }}
              >
                4.2
              </span>
              <div className="flex mt-0.5">
                {STAR_INDICES.map((i) => (
                  <Star
                    key={i}
                    size={10}
                    className={
                      i < 4
                        ? "fill-[oklch(0.3_0.1_150)] text-[oklch(0.3_0.1_150)]"
                        : "text-[oklch(0.3_0.1_150)]"
                    }
                  />
                ))}
              </div>
              <span
                className="text-[9px] mt-0.5 font-semibold"
                style={{ color: "var(--forest-green-dark)" }}
              >
                RATED
              </span>
            </div>
          </div>

          {/* Text */}
          <div ref={textRef} className="fade-in fade-in-delay-2">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{
                background: "oklch(0.92 0.04 140)",
                color: "var(--forest-green)",
              }}
            >
              <Leaf size={12} />
              About Us
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-5 leading-tight"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                color: "var(--forest-green)",
              }}
            >
              A Garden of Flavours,
              <br />
              <span style={{ color: "var(--gold-dark)" }}>
                A Place to Belong
              </span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
              Zaika Garden Restaurant is a spacious garden-style family
              restaurant offering traditional Indian meals in a relaxed and
              natural leafy environment. Known for our delicious food, quick
              service, and comfortable garden atmosphere — perfect for family
              dinners, celebrations, and parties.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              Located on the Highway in Palanpur, Deesa, Gujarat, we have been
              serving authentic Indian cuisine to families and travellers,
              creating memories one meal at a time.
            </p>

            {/* Stat badges */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Star, label: "4.2 Star Rating", sub: "Google Reviews" },
                { icon: Users, label: "1500+ Reviews", sub: "Happy Guests" },
                {
                  icon: () => (
                    <span
                      className="text-lg font-bold"
                      style={{
                        fontFamily: '"Playfair Display", Georgia, serif',
                        color: "var(--gold-dark)",
                      }}
                    >
                      ₹
                    </span>
                  ),
                  label: "₹200–₹400",
                  sub: "Per Person",
                },
                { icon: Clock, label: "Open Daily", sub: "10 AM – 11 PM" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-start gap-3 p-4 rounded-xl"
                  style={{
                    background: "var(--cream-dark)",
                    border: "1px solid oklch(0.88 0.03 80)",
                  }}
                >
                  <div
                    className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.92 0.04 140)" }}
                  >
                    <stat.icon
                      size={16}
                      style={{ color: "var(--forest-green)" }}
                    />
                  </div>
                  <div>
                    <div
                      className="text-sm font-bold"
                      style={{ color: "var(--charcoal)" }}
                    >
                      {stat.label}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stat.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── MenuSection ─────────────────────────────────────────────────────────────
function MenuSection() {
  return (
    <section
      id="menu"
      className="py-20 md:py-28"
      style={{
        background: "var(--forest-green)",
        position: "relative",
        overflow: "hidden",
      }}
      data-ocid="menu.section"
    >
      {/* Decorative background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, oklch(0.97 0.018 85) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: "oklch(0.75 0.15 80 / 0.2)",
              color: "var(--gold-light)",
            }}
          >
            <Star size={12} />
            Our Menu
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold mb-3 text-white"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Our Popular Dishes
          </h2>
          <div className="section-divider" />
          <p className="mt-4 text-white/70 text-base max-w-xl mx-auto">
            Crafted with love and traditional spices — every dish tells a story
            of Gujarat's rich culinary heritage.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {DISHES.map((dish, i) => (
            <DishCard key={dish.name} dish={dish} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DishCard({
  dish,
  index,
}: { dish: (typeof DISHES)[0]; index: number }) {
  const ref = useFadeIn();
  const delayClass = `fade-in-delay-${Math.min(index, 6)}`;

  return (
    <div
      ref={ref}
      className={`fade-in ${delayClass} menu-card`}
      data-ocid={`menu.item.${index}`}
    >
      <Card
        className="overflow-hidden border-0 h-full"
        style={{ background: "var(--warm-white)" }}
      >
        <div className="aspect-[3/2] overflow-hidden relative">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
          {/* Badge */}
          <div
            className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide"
            style={{
              background: "var(--gold)",
              color: "var(--forest-green-dark)",
            }}
          >
            {dish.badge}
          </div>
          {/* Veg indicator */}
          <div
            className={`absolute top-3 left-3 w-5 h-5 rounded-sm border-2 flex items-center justify-center ${
              dish.veg ? "border-green-500 bg-white" : "border-red-500 bg-white"
            }`}
          >
            <div
              className={`w-2.5 h-2.5 rounded-full ${dish.veg ? "bg-green-500" : "bg-red-500"}`}
            />
          </div>
        </div>
        <CardContent className="p-4">
          <h3
            className="text-base font-bold mb-1"
            style={{
              color: "var(--forest-green)",
              fontFamily: '"Playfair Display", Georgia, serif',
            }}
          >
            {dish.name}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            {dish.description}
          </p>
          <div className="flex items-center justify-between">
            <span
              className="text-lg font-bold"
              style={{
                color: "var(--gold-dark)",
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
            >
              {dish.price}
            </span>
            <span className="text-[10px] text-muted-foreground">per plate</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── ServicesSection ──────────────────────────────────────────────────────────
function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 md:py-28"
      style={{ background: "var(--cream)" }}
      data-ocid="services.section"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          title="What We Offer"
          subtitle="From garden dining to party events — we have everything you need for a memorable experience."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: { service: (typeof SERVICES)[0]; index: number }) {
  const ref = useFadeIn();
  const delayClass = `fade-in-delay-${Math.min(index, 6)}`;
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`fade-in ${delayClass}`}
      data-ocid={`services.item.${index}`}
    >
      <Card
        className="p-6 h-full border transition-all duration-300 hover:-translate-y-1 group"
        style={{
          borderColor: "oklch(0.88 0.03 80)",
          background: "var(--warm-white)",
        }}
      >
        <CardContent className="p-0">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors group-hover:scale-105 transition-transform duration-200"
            style={{ background: "oklch(0.92 0.04 140)" }}
          >
            <Icon size={22} style={{ color: "var(--forest-green)" }} />
          </div>
          <h3
            className="text-lg font-bold mb-2"
            style={{
              color: "var(--forest-green)",
              fontFamily: '"Playfair Display", Georgia, serif',
            }}
          >
            {service.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {service.description}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── GallerySection ──────────────────────────────────────────────────────────
function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-20 md:py-28"
      style={{ background: "var(--cream-dark)" }}
      data-ocid="gallery.section"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          title="A Glimpse of Zaika Garden"
          subtitle="Step into our world of lush greenery, elegant interiors, and vibrant celebrations."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((img, i) => {
            const isLarge = i === 0;
            return (
              <div
                key={img.src}
                className={`gallery-item rounded-xl overflow-hidden shadow-card ${
                  isLarge ? "sm:col-span-2 sm:row-span-2" : ""
                }`}
                style={{ aspectRatio: isLarge ? "1" : "4/3" }}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="gallery-overlay">
                  <div className="absolute bottom-4 left-4">
                    <span
                      className="text-white font-semibold text-sm"
                      style={{
                        fontFamily: '"Playfair Display", Georgia, serif',
                      }}
                    >
                      {img.label}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── ReviewsSection ──────────────────────────────────────────────────────────
function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 md:py-28"
      style={{
        background: "var(--forest-green)",
        position: "relative",
        overflow: "hidden",
      }}
      data-ocid="reviews.section"
    >
      {/* Decorative bg */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, oklch(0.97 0.018 85) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Rating summary */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: "oklch(0.75 0.15 80 / 0.2)",
              color: "var(--gold-light)",
            }}
          >
            <Star size={12} className="fill-current" />
            Customer Reviews
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4 text-white"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            What Our Guests Say
          </h2>
          <div className="section-divider" />

          {/* Big rating */}
          <div
            className="mt-8 inline-flex items-center gap-4 px-8 py-4 rounded-2xl"
            style={{
              background: "oklch(0.75 0.15 80 / 0.12)",
              border: "1px solid oklch(0.75 0.15 80 / 0.25)",
            }}
          >
            <span
              className="text-5xl font-bold"
              style={{
                color: "var(--gold)",
                fontFamily: '"Playfair Display", Georgia, serif',
              }}
            >
              4.2
            </span>
            <div>
              <div className="flex gap-1 mb-1">
                {STAR_INDICES.map((i) => (
                  <Star
                    key={i}
                    size={20}
                    className={
                      i < 4
                        ? "fill-[oklch(0.75_0.15_80)] text-[oklch(0.75_0.15_80)]"
                        : "text-[oklch(0.75_0.15_80)] opacity-40"
                    }
                  />
                ))}
              </div>
              <p className="text-white/70 text-sm">Based on 1500+ reviews</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REVIEWS.map((review, i) => (
            <ReviewCard key={review.name} review={review} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  review,
  index,
}: { review: (typeof REVIEWS)[0]; index: number }) {
  const ref = useFadeIn();
  const delayClass = `fade-in-delay-${Math.min(index, 4)}`;

  return (
    <div
      ref={ref}
      className={`fade-in ${delayClass}`}
      data-ocid={`reviews.item.${index}`}
    >
      <Card
        className="p-5 h-full border-0"
        style={{
          background: "oklch(0.97 0.018 85 / 0.08)",
          backdropFilter: "blur(8px)",
          border: "1px solid oklch(0.97 0.018 85 / 0.12)",
        }}
      >
        <CardContent className="p-0">
          <StarRating count={review.rating} />
          <p className="mt-3 text-white/85 text-sm leading-relaxed mb-4">
            "{review.text}"
          </p>
          <div className="flex items-center gap-3 mt-auto">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
              style={{
                background: "var(--gold)",
                color: "var(--forest-green-dark)",
              }}
            >
              {review.name.charAt(0)}
            </div>
            <div>
              <div className="text-white font-semibold text-sm">
                {review.name}
              </div>
              <div className="text-white/50 text-xs">{review.date}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── ContactSection ──────────────────────────────────────────────────────────
function ContactSection() {
  const { actor } = useActor();
  const [form, setForm] = useState<ContactForm>({
    senderName: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback(
    (field: keyof ContactForm, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) {
      toast.error("Connection unavailable. Please try again.");
      return;
    }
    setIsSubmitting(true);
    try {
      await actor.submitContactMessage(
        form.senderName,
        form.phone,
        form.message,
      );
      setSubmitted(true);
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ senderName: "", phone: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const infoRef = useFadeIn();
  const formRef = useFadeIn();

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{ background: "var(--cream)" }}
      data-ocid="contact.section"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Find Us & Get in Touch"
          subtitle="We'd love to hear from you. Come visit us or reach out anytime."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Info */}
          <div ref={infoRef} className="fade-in space-y-8">
            <div className="space-y-5">
              {[
                {
                  icon: MapPin,
                  title: "Our Location",
                  content: "Highway, Palanpur, Deesa, Gujarat 385001, India",
                },
                {
                  icon: Phone,
                  title: "Phone Number",
                  content: "094279 52525",
                },
                {
                  icon: Clock,
                  title: "Opening Hours",
                  content: "Open Daily: 10:00 AM – 11:00 PM",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 items-start">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "oklch(0.92 0.04 140)" }}
                  >
                    <item.icon
                      size={20}
                      style={{ color: "var(--forest-green)" }}
                    />
                  </div>
                  <div>
                    <h4
                      className="font-semibold text-sm mb-0.5"
                      style={{ color: "var(--forest-green)" }}
                    >
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {item.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                className="flex-1 font-semibold"
                style={{
                  background: "var(--forest-green)",
                  color: "var(--cream)",
                }}
              >
                <a href="tel:09427952525" data-ocid="contact.call_button">
                  <Phone size={16} className="mr-2" />
                  Call Now
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="flex-1 font-semibold"
                style={{
                  borderColor: "var(--forest-green)",
                  color: "var(--forest-green)",
                }}
              >
                <a
                  href="https://www.google.com/maps/search/Zaika+Garden+Restaurant+Palanpur"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="contact.directions_button"
                >
                  <MapPin size={16} className="mr-2" />
                  Get Directions
                </a>
              </Button>
            </div>

            {/* Map */}
            <div
              className="rounded-xl overflow-hidden shadow-card border"
              style={{ borderColor: "oklch(0.88 0.03 80)" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.8!2d72.43!3d24.17!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sZaika+Garden+Restaurant!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="300"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Zaika Garden Restaurant Location"
                data-ocid="contact.map_marker"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div ref={formRef} className="fade-in fade-in-delay-2">
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                background: "var(--warm-white)",
                border: "1px solid oklch(0.88 0.03 80)",
                boxShadow: "0 2px 20px oklch(0.3 0.1 150 / 0.08)",
              }}
            >
              <h3
                className="text-xl font-bold mb-1"
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  color: "var(--forest-green)",
                }}
              >
                Send Us a Message
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                We'll reply within a few hours.
              </p>

              {submitted ? (
                <div
                  className="flex flex-col items-center gap-3 py-8 text-center"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle
                    size={44}
                    className="text-[oklch(0.55_0.14_150)]"
                  />
                  <h4
                    className="font-bold text-lg"
                    style={{ color: "var(--forest-green)" }}
                  >
                    Message Received!
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Thank you for reaching out. We'll get back to you shortly.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                    style={{
                      borderColor: "var(--forest-green)",
                      color: "var(--forest-green)",
                    }}
                  >
                    Send Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-name">Your Name *</Label>
                    <Input
                      id="contact-name"
                      placeholder="Enter your name"
                      value={form.senderName}
                      onChange={(e) =>
                        handleChange("senderName", e.target.value)
                      }
                      required
                      data-ocid="contact.name_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-phone">Phone Number *</Label>
                    <Input
                      id="contact-phone"
                      type="tel"
                      placeholder="Your phone number"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      required
                      data-ocid="contact.phone_input"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-message">Message *</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="How can we help you?"
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      rows={4}
                      required
                      data-ocid="contact.message_textarea"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full font-semibold mt-2"
                    style={{
                      background: "var(--forest-green)",
                      color: "var(--cream)",
                    }}
                    disabled={isSubmitting}
                    data-ocid="contact.submit_button"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="mr-2 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer({ onBookTable }: { onBookTable: () => void }) {
  const currentYear = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="py-12 md:py-16"
      style={{ background: "var(--forest-green-dark)", color: "var(--cream)" }}
      data-ocid="footer.section"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "var(--gold)" }}
              >
                <Leaf size={18} style={{ color: "var(--forest-green-dark)" }} />
              </div>
              <div>
                <div
                  className="font-bold text-lg leading-none text-white"
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                >
                  Zaika Garden
                </div>
                <div
                  className="text-[10px] tracking-widest uppercase"
                  style={{ color: "var(--gold-light)" }}
                >
                  Restaurant
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Authentic Indian cuisine in a lush garden setting. Making every
              meal a celebration since our founding.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-[oklch(0.75_0.15_80/0.2)]"
                style={{ border: "1px solid oklch(0.97 0.018 85 / 0.2)" }}
                aria-label="Facebook"
              >
                <Facebook size={16} className="text-white/70" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-[oklch(0.75_0.15_80/0.2)]"
                style={{ border: "1px solid oklch(0.97 0.018 85 / 0.2)" }}
                aria-label="Instagram"
              >
                <Instagram size={16} className="text-white/70" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-[oklch(0.75_0.15_80/0.2)]"
                style={{ border: "1px solid oklch(0.97 0.018 85 / 0.2)" }}
                aria-label="Twitter / X"
              >
                <Twitter size={16} className="text-white/70" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-bold text-sm tracking-widest uppercase mb-4"
              style={{ color: "var(--gold)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="text-white/60 hover:text-white text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[oklch(0.75_0.15_80)] rounded"
                    data-ocid={`footer.${link.label.toLowerCase()}.link`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              className="font-bold text-sm tracking-widest uppercase mb-4"
              style={{ color: "var(--gold)" }}
            >
              Contact Info
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-2 text-sm text-white/60">
                <MapPin
                  size={15}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "var(--gold-light)" }}
                />
                <span>Highway, Palanpur, Deesa, Gujarat 385001</span>
              </li>
              <li>
                <a
                  href="tel:09427952525"
                  className="flex gap-2 text-sm text-white/60 hover:text-white transition-colors"
                >
                  <Phone
                    size={15}
                    className="mt-0.5 flex-shrink-0"
                    style={{ color: "var(--gold-light)" }}
                  />
                  <span>094279 52525</span>
                </a>
              </li>
              <li className="flex gap-2 text-sm text-white/60">
                <Clock
                  size={15}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "var(--gold-light)" }}
                />
                <span>Daily: 10:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Book Table CTA */}
          <div>
            <h4
              className="font-bold text-sm tracking-widest uppercase mb-4"
              style={{ color: "var(--gold)" }}
            >
              Reservations
            </h4>
            <p className="text-white/60 text-sm mb-4">
              Reserve your table in advance for a guaranteed seamless
              experience.
            </p>
            <Button
              onClick={onBookTable}
              className="w-full font-semibold shadow-gold"
              style={{
                background: "var(--gold)",
                color: "var(--forest-green-dark)",
              }}
              data-ocid="footer.book_table_button"
            >
              Book a Table
            </Button>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/40"
          style={{ borderColor: "oklch(0.97 0.018 85 / 0.1)" }}
        >
          <p>© {currentYear} Zaika Garden Restaurant. All Rights Reserved.</p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/70 transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── ScrollToTop ──────────────────────────────────────────────────────────────
function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center shadow-gold transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.75_0.15_80)]"
      style={{ background: "var(--gold)", color: "var(--forest-green-dark)" }}
      aria-label="Scroll to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

  const openBooking = useCallback(() => setBookingOpen(true), []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Toaster position="top-right" richColors />

      <Navbar onBookTable={openBooking} />

      <main>
        <HeroSection onBookTable={openBooking} />
        <AboutSection />
        <MenuSection />
        <ServicesSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
      </main>

      <Footer onBookTable={openBooking} />

      <BookingModal open={bookingOpen} onClose={closeBooking} />
      <ScrollToTop />
    </div>
  );
}
