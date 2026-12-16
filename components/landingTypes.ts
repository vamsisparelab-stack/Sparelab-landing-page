// Public CMS response at data.landing.
export type Landing = {
  vehicleModel?: "default" | "audi" | "mercedes-benz" | "mg";
  palette?: { brand: string; darkBrand: string; sectionBackground: string };
  categories: {
    categories: {
      title: string;
      count: string;
      icon: string;
      href: string;
    }[];
    eyebrow: string;
    title: string;
    description: string;
  };
  footer: {
    vendorLabel: string;
    vendorTitle: string;
    vendorHighlight: string;
    contactPrompt: string;
    brandBadge: string;
    signoff: string;
    emailHref: string;
    email: string;
    registrationHref: string;
    onboardingTitle: string;
    vendorIntro: string;
    brandDescription: string;
    copyright: string;
    benefits: string[];
    onboarding: {
      title: string;
      description: string;
    }[];
    columns: {
      title: string;
      links: {
        href: string;
        label: string;
      }[];
    }[];
    legalLinks: {
      href: string;
      label: string;
    }[];
    verified: string;
    secure: string;
    quality: string;
  };
  hero: {
    eyebrow: string;
    certification: string;
    title: string;
    highlight: string;
    description: string;
    servicesLabel: string;
    garageLabel: string;
    benefits: {
      icon: string;
      title: string;
      detail: string;
    }[];
  };
  navigation: {
    links: {
      href: string;
      label: string;
    }[];
    label: string;
    closeMenu: string;
    openMenu: string;
    signIn: string;
    getStarted: string;
  };
  network: {
    stats: {
      value: number;
      suffix: string;
      title: string;
      description: string;
    }[];
    brands: {
      name: string;
      icon: string;
    }[];
    statsLabel: string;
    brandsLabel: string;
    brandListLabel: string;
    brandHeadline: string;
    fitment: string;
  };
  "oe-promise": {
    eyebrow: string;
    title: string;
    titleSuffix: string;
    subtitle: string;
    description: string;
    emphasis: string;
    descriptionSuffix: string;
    points: string[];
  };
  products: {
    products: ({
      title: string;
      partName: string;
      price: string;
      part: string;
      type: string;
      brand: string;
      warranty: string;
      cheaperName: string;
      cheaperPrice: string;
      savings: string;
      image: string;
      webpImage: string;
      compatibleVehicles: string;
      fitmentDetails: string;
    } | {
      fitmentDetails?: undefined;
      title: string;
      partName: string;
      price: string;
      part: string;
      type: string;
      brand: string;
      warranty: string;
      cheaperName: string;
      cheaperPrice: string;
      savings: string;
      image: string;
      webpImage: string;
      compatibleVehicles: string;
    })[];
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    catalogLabel: string;
    stockLabel: string;
    partNumberLabel: string;
    fitLabel: string;
    leadTimeLabel: string;
    leadTime: string;
    quantityLabel: string;
    addedLabel: string;
    removeLabel: string;
    addLabel: string;
    previousLabel: string;
    nextLabel: string;
    slidesLabel: string;
    eachLabel: string;
    savingsLabel: string;
    decreaseQuantity: string;
    increaseQuantity: string;
    quantityOutput: string;
    slideLabel: string;
  };
  search: {
    searchTabs: {
      id: string;
      label: string;
      placeholder: string;
    }[];
    quickFilters: string[];
    emptyMessage: string;
    submitLabel: string;
    filtersLabel: string;
    requestLabel: string;
    tabListLabel: string;
    inputLabel: string;
    clearLabel: string;
    resultsMessage: string;
  };
  site: {
    metadata: {
      title: string;
      description: string;
    };
    telemetryHeading: {
      eyebrow: string;
      title: string;
      description: string;
    };
    pageLoading: string;
    vehicleLoading: string;
    telemetryLoading: string;
    homeLabel: string;
    brandName: string;
    brandSuffix: string;
    tagline: string;
    vehicleUnavailable: string;
    backToTop: string;
    scrollProgress: string;
    themeLabels: {
      light: string;
      dark: string;
    };
    themeDrive: {
      light: {
        title: string;
        subtitle: string;
      };
      dark: {
        title: string;
        subtitle: string;
      };
      brand: string;
    };
  };
  telemetry: {
    requestedParts: {
      partName: string;
      quantity: number;
      unit: string;
    }[];
    enquiryStages: {
      enquiry: {
        title: string;
        description: string;
      };
      quotation: {
        title: string;
        description: string;
      };
      purchase: {
        title: string;
        description: string;
      };
      delivered: {
        title: string;
        description: string;
      };
    };
    enquiryNumber: string;
    vendorDescription: string;
    encryptionLabel: string;
    unitLabel: string;
    createdTitle: string;
    quoteSummary: string;
    taxLabel: string;
    acceptedLabel: string;
    trackingTitle: string;
    certificateDescription: string;
    certificateLink: string;
    assuranceLabel: string;
    vendorInitials: string;
    vendorName: string;
    cartTitle: string;
    partLabel: string;
    quantityLabel: string;
    price: string;
    certificateTitle: string;
    doneLabel: string;
    createdMessage: string;
    quotedParts: string;
    quoteLabel: string;
    totalLabel: string;
    acceptLabel: string;
    readyLabel: string;
    receivedLabel: string;
    awaitingLabel: string;
    completeLabel: string;
    progressLabel: string;
    upcomingLabel: string;
    itemsLabel: string;
    typingLabel: string;
    sendLabel: string;
    stepsLabel: string;
    closeLabel: string;
    typingPlaceholder: string;
    enquiryLabel: string;
    certificateBanner: string;
    certificateReference: string;
    certificateChecks: string[];
  };
  trust: {
    trustCards: {
      icon: string;
      tag: string;
      title: string;
      text: string;
      assurance: string;
    }[];
    eyebrow: string;
    description: string;
    title: string;
    highlight: string;
    bannerTitle: string;
    bannerDescription: string;
    linkLabel: string;
  };
  "vehicle-categories": {
    categories: {
      id: string;
      label: string;
      icon: string;
      title: string;
      highlight: string;
      description: string;
      searchPlaceholder: string;
      primaryLabel: string;
      primaryHref: string;
    }[];
  };
  workflow: {
    workflow: {
      number: string;
      title: string;
      description: string;
      note: string;
      icon: string;
    }[];
    testimonials: {
      quote: string;
      name: string;
      role: string;
      initials: string;
    }[];
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    reviewsEyebrow: string;
    reviewsTitle: string;
    ratingLabel: string;
  };
  layout: {
    sections: string[];
    signInHref: string;
    getStartedHref: string;
    servicesHref: string;
    garageHref: string;
    catalogHref: string;
    searchHref: string;
    trustHref: string;
    homeHref: string;
  };
};
