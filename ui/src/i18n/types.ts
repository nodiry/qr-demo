export type Locale = "ko" | "en" | "ru";

export type Translations = {
  hero: {
    badge: string;
    line1: string;
    line2: string;
    desc: string;
  };
  input: {
    modeUrl: string;
    modeText: string;
    placeholderUrl: string;
    placeholderText: string;
    clear: string;
    try: string;
    charCount: (n: number) => string;
  };
  panel: {
    customizeTitle: string;
    customizeDesc: string;
    previewTitle: string;
    previewDesc: string;
  };
  tabs: {
    style: string;
    colors: string;
    logo: string;
    options: string;
  };
  style: {
    dataModules: string;
    cornerFrame: string;
    cornerDot: string;
    square: string;
    rounded: string;
    dots: string;
    pill: string;
    classy: string;
    circle: string;
  };
  colors: {
    foreground: string;
    background: string;
    gradient: string;
    gradientDesc: string;
    color1: string;
    color2: string;
    rotation: string;
    linear: string;
    radial: string;
  };
  logo: {
    dropTitle: string;
    dropDesc: string;
    uploaded: string;
    shownInCenter: string;
    sizeLabel: string;
    radiusLabel: string;
    warning: string;
  };
  options: {
    ecLabel: string;
    ecDesc: string;
    marginLabel: string;
    marginUnit: (n: number) => string;
    sizeLabel: string;
  };
  preview: {
    title: string;
    desc: string;
    emptyDesc: string;
    downloadSvg: string;
    downloadPng: string;
    copyTooltip: string;
    copied: string;
    share: string;
    retry: string;
    generating: string;
  };
  howItWorks: {
    button: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    close: string;
    prev: string;
    next: string;
    stepLabel: (n: number) => string;
  };
  footer: {
    tagline: string;
    viewSource: string;
    openPlatform: string;
    currentApp: string;
  };
};
