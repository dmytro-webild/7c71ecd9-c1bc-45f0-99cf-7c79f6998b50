"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Services",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="GAURAV SMM PANEL"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      title="Welcome to GAURAV SMM PANEL"
      description="Unlock the power of social media with the most trusted SMM Panel. Fast, secure, and affordable services for your brand growth."
      testimonials={[
        {
          name: "Rahul K.",
          handle: "@rahulmarketing",
          testimonial: "Excellent service and instant delivery! My growth has been consistent.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=1",
        },
        {
          name: "Anita S.",
          handle: "@anita_influencer",
          testimonial: "Best SMM panel I have used, very user friendly interface.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=2",
        },
        {
          name: "Vijay P.",
          handle: "@vijay_creatives",
          testimonial: "Reliable and great prices. Highly recommended for influencers.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=3",
        },
        {
          name: "Neha V.",
          handle: "@neha_business",
          testimonial: "Fastest support team and top quality results. Worth it!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=4",
        },
        {
          name: "Amit M.",
          handle: "@amit_official",
          testimonial: "Great platform to scale social media presence effortlessly.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=5",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/media-hub-digital-community-icon_53876-13809.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          alt: "User 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Instagram Growth",
        },
        {
          type: "text",
          text: "TikTok Engagement",
        },
        {
          type: "text",
          text: "YouTube Views",
        },
        {
          type: "text",
          text: "Twitter Likes",
        },
        {
          type: "text",
          text: "Facebook Fans",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      negativeCard={{
        items: [
          "Zero Downtime",
          "No Hidden Fees",
          "Guaranteed Quality",
          "No Bots Policy",
          "Data Privacy",
        ],
      }}
      positiveCard={{
        items: [
          "Fastest Order Completion",
          "24/7 Customer Support",
          "Secure Payment Methods",
          "Global Coverage",
          "API Access",
        ],
      }}
      title="Why Choose Us?"
      description="We provide cutting-edge solutions for your digital marketing needs."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Instagram Followers",
          price: "$0.99 / 1k",
          variant: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/cool-different-types-buttons_23-2150170580.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "TikTok Views",
          price: "$0.50 / 1k",
          variant: "Fast",
          imageSrc: "http://img.b2bpic.net/free-photo/market-trends-concept-with-smartphone_23-2150372420.jpg?_wi=1",
        },
        {
          id: "p3",
          name: "YouTube Views",
          price: "$2.99 / 1k",
          variant: "Stable",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-making-beauty-vlog-with-her-professional-camera_23-2149039671.jpg?_wi=1",
        },
        {
          id: "p4",
          name: "Twitter Likes",
          price: "$0.75 / 1k",
          variant: "Instant",
          imageSrc: "http://img.b2bpic.net/free-photo/cool-different-types-buttons_23-2150170580.jpg?_wi=2",
        },
        {
          id: "p5",
          name: "Facebook Fans",
          price: "$1.50 / 1k",
          variant: "Real",
          imageSrc: "http://img.b2bpic.net/free-photo/market-trends-concept-with-smartphone_23-2150372420.jpg?_wi=2",
        },
        {
          id: "p6",
          name: "Telegram Members",
          price: "$0.80 / 1k",
          variant: "Active",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-making-beauty-vlog-with-her-professional-camera_23-2149039671.jpg?_wi=2",
        },
      ]}
      title="Our Services"
      description="High-quality social media engagement services for every platform."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Agencies",
        "Influencers",
        "Brands",
        "Creators",
        "Startups",
        "Enterprises",
        "Consultants",
      ]}
      title="Trusted by Thousands"
      description="Used by top marketing agencies and influencers worldwide."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact"
      tag="Milestones"
      metrics={[
        {
          id: "m1",
          value: "500k+",
          description: "Orders Completed",
        },
        {
          id: "m2",
          value: "24/7",
          description: "Customer Support",
        },
        {
          id: "m3",
          value: "99.9%",
          description: "Uptime Guarantee",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Rahul K.",
          date: "2023-10-01",
          title: "Great Service",
          quote: "The best platform for SMM services!",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=6",
        },
        {
          id: "t2",
          name: "Anita S.",
          date: "2023-10-05",
          title: "Excellent",
          quote: "Fast delivery and amazing support.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=7",
        },
        {
          id: "t3",
          name: "Vijay P.",
          date: "2023-10-10",
          title: "Top Notch",
          quote: "Real active followers and engagement.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=8",
        },
        {
          id: "t4",
          name: "Neha V.",
          date: "2023-10-12",
          title: "Reliable",
          quote: "Will definitely use again for all my accounts.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=9",
        },
        {
          id: "t5",
          name: "Amit M.",
          date: "2023-10-15",
          title: "Perfect",
          quote: "Easy to add funds and place orders.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=10",
        },
      ]}
      title="User Reviews"
      description="Hear what our happy customers say about our services."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Contact Us"
      title="Ready to Grow?"
      description="Reach out to our professional team for any support or bulk orders."
      buttons={[
        {
          text: "Contact Support",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="GAURAV SMM PANEL"
      leftLink={{
        text: "Terms of Service",
        href: "#",
      }}
      rightLink={{
        text: "Privacy Policy",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
