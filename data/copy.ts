export const COPY = {
  site: {
    name: "Through the Woods",
    heading: "THROUGH THE WOODS",
    description: "Welcome to the official blog of 'Through the Woods'",
    keywords: [
      "hiking",
      "outdoors",
      "blog",
      "through the woods",
      "woods",
      "camping",
      "nature",
      "mountains",
    ],
    homeLinkLabel: "Through the Woods home",
    tagline: "Trail notes, photos and stats from every hike, wherever it leads.",
  },
  footer: {
    copyright: (year: number) => `© ${year}`,
    authorName: "Jeremiah Canlas",
    authorUrl: "https://jeremiahcanlas.com",
    reportIssue: "Report an issue",
    issuesUrl: "https://github.com/jeremiahcanlas/through-the-woods/issues",
  },
  nav: {
    trails: "TRAILS",
    stats: "STATS",
    create: "CREATE",
    logOut: "LOG OUT",
    exitDemo: "EXIT DEMO",
  },
  home: {
    recentHeading: "Recently added",
    scrollHint: "Skip to recently added trails",
    viewAll: "View All Trails",
  },
  trails: {
    title: "Trails",
    mapTitle: "Trail Map",
    newTrail: "New Trail",
    searchLabel: "Search trails",
    searchPlaceholder: "Search by name or area",
    clearSearch: "Clear search",
    resultCount: (count: number, query: string): string => {
      const trails = count === 1 ? "trail" : "trails";

      if (query) {
        return count === 0
          ? `No trails found for “${query}”`
          : `${count} ${trails} found for “${query}”`;
      }

      return count === 0 ? "No trails yet." : `${count} ${trails}`;
    },
    viewsLabel: "Trail views",
    tilesView: "Tiles",
    mapView: "Map",
  },
  trail: {
    noDuration: "No duration",
    noDurationShort: "—",
    cardFigures: (distance: string, elevation: string, difficulty: string) =>
      `${distance}, ${elevation} climbed, ${difficulty.toLowerCase()}`,
    placeAndDate: (city: string, date: string) => `${city}, posted ${date}`,
    facts: {
      distance: "Distance",
      elevationGain: "Elevation gain",
      duration: "Time",
      routeType: "Route",
      difficulty: "Difficulty",
      rating: "Rating",
      recording: "Recording",
    },
    ratingValue: (rating: number, maxRating: number) =>
      `${rating} of ${maxRating}`,
    viewOnAllTrails: "View on AllTrails",
    backToTrails: "← Trails",
    edit: "Edit",
    notFoundHeading: "Trail not found",
    notFoundBody: "It may have been deleted, or it was saved in another browser.",
  },
  map: {
    label: "Map of all trails",
    missingToken:
      "The map needs a Mapbox token: add NEXT_PUBLIC_MAPBOX_TOKEN to .env.local.",
    webGlUnavailable:
      "The map can't be shown because WebGL is turned off or not supported in this browser.",
    loadFailed: "The map couldn't load here, but every trail is still in the tiles.",
    toTiles: "Browse the tiles",
  },
  stats: {
    title: "Statistics",
    ridge: {
      label: "Every trail as a peak",
      explanation:
        "Each peak is a trail, oldest first. Its width is the distance and its height the elevation gain.",
      peakLabel: (title: string, distance: string, elevation: string) =>
        `${title}: ${distance}, ${elevation} climbed`,
      startLabel: "0 km",
    },
    totals: {
      distance: "walked",
      elevation: "climbed",
      duration: "on the trail",
      trails: (areaCount: number) =>
        `trails in ${areaCount} ${areaCount === 1 ? "area" : "areas"}`,
    },
    comparisons: (marathons: string, cnTowers: string, days: string) =>
      `That's ${marathons} marathons on foot, ${cnTowers} CN Towers of climbing, and ${days} days spent out on the trail.`,
    recordsHeading: "Records",
    records: {
      longest: "Longest",
      biggestClimb: "Biggest climb",
      longestDay: "Longest day",
      steepest: "Steepest",
    },
    difficultyHeading: "By difficulty",
    areaHeading: "By area",
    otherAreas: "Other",
    barCount: (label: string, count: number) =>
      `${label}: ${count} ${count === 1 ? "trail" : "trails"}`,
    empty: "No trails yet. Add one and it shows up here.",
  },
  form: {
    createTitle: "New trail",
    createIntro:
      "Log a hike: where it was, how it went, and a few photos. It's saved in this browser.",
    editTitle: "Edit trail",
    backToTrail: (title: string) => `← ${title}`,
    optional: "optional",
    sections: {
      trail: "The trail",
      hike: "The hike",
      writeUp: "Write-up",
      photos: "Photos",
    },
    titleLabel: "Trail name",
    titlePlaceholder: "Garibaldi Lake",
    cityLabel: "Area",
    cityPlaceholder: "Squamish",
    cityHelper: "Shown on the trail, and used to group trails on the statistics page.",
    locationLabel: "Trailhead or park",
    locationPlaceholder: "Stawamus Chief Provincial Park",
    locationHelper: "No need to repeat the area: it's added to the map search.",
    descriptionLabel: "Write-up",
    descriptionPlaceholder:
      "How was it? The view at the top, the trail conditions, what you'd tell a friend going next.",
    allTrailsLabel: "AllTrails recording",
    allTrailsPlaceholder: "https://www.alltrails.com/explore/recording/…",
    ratingLabel: "Rating",
    difficultyLabel: "Difficulty",
    routeTypeLabel: "Route",
    distanceLabel: "Distance",
    elevationLabel: "Elevation gain",
    durationLabel: "Time",
    charactersLeft: (remaining: number) =>
      `${remaining} ${remaining === 1 ? "character" : "characters"} left`,
    errors: {
      titleMissing: "Give the trail a name.",
      cityMissing: "Enter the area, like the nearest town.",
      locationMissing: "Enter a trailhead, park or address, so the trail can go on the map.",
      descriptionMissing: "Write a few lines about the hike.",
      distanceMissing: "Enter the distance in km.",
      distanceRange: (min: number, max: number) =>
        `Distance must be between ${min} and ${max} km.`,
      elevationMissing: "Enter the elevation gain in metres (0 for a flat trail).",
      elevationRange: (max: string) =>
        `Elevation gain must be between 0 and ${max} m.`,
      difficultyMissing: "Choose how hard the hike was.",
      routeTypeMissing: "Choose the kind of route.",
      allTrailsInvalid:
        "Enter an AllTrails recording link, starting with https://www.alltrails.com/explore/recording/",
    },
    create: "Post trail",
    creating: "Posting",
    update: "Save changes",
    updating: "Saving",
    clear: "Clear form",
    cancel: "Cancel",
    delete: "Delete trail",
    deleteConfirm: {
      title: (trailTitle: string) => `Delete ${trailTitle}?`,
      body: "It's removed from this browser, along with its photos. A published trail comes back with Reset demo; your own trails don't.",
      confirm: "Delete trail",
      cancel: "Keep it",
    },
    pinnedAt: (place: string) => `Pinned on the map at ${place}.`,
    notMapped: {
      missingToken:
        "It isn't on the map yet: add a Mapbox token so trails can be placed from their location.",
      notFound:
        "It isn't on the map: the location couldn't be found. Try a more specific address.",
    },
    created: { title: "Trail posted" },
    updated: { title: "Changes saved" },
    deleted: { title: "Trail deleted" },
    saveFailed: {
      title: "The trail couldn't be saved",
      description:
        "This browser didn't allow it: storage may be full or turned off. Your entries are still in the form.",
    },
    deleteFailed: {
      title: "The trail couldn't be deleted",
      description:
        "This browser didn't allow it: storage may be full or turned off.",
    },
  },
  photos: {
    alt: (trailTitle: string, photoNumber: number) =>
      `${trailTitle}, photo ${photoNumber}`,
    newTrailTitle: "New trail",
    galleryLabel: (trailTitle: string) => `Photos of ${trailTitle}`,
    creditLabel: "Photo:",
    previous: "Previous photo",
    next: "Next photo",
    add: "Add photos",
    adding: "Adding photos",
    remove: "Remove photo",
    helper: (maxPhotos: number) =>
      `Up to ${maxPhotos} photos. They're resized and saved in this browser only.`,
    tooMany: (maxPhotos: number) => ({
      title: `You can add up to ${maxPhotos} photos`,
      description: "The extra photos were skipped.",
    }),
    unreadable: (fileNames: string) => ({
      title: "Some photos couldn't be added",
      description: `${fileNames} couldn't be read. Try a JPEG or PNG.`,
    }),
    tooLarge: (fileNames: string, maxMegabytes: number) => ({
      title: "Some photos are too large",
      description: `Skipped ${fileNames}: each photo can be up to ${maxMegabytes} MB.`,
    }),
    notImages: (fileNames: string) => ({
      title: "Only photos can be added",
      description: `Skipped ${fileNames}: only image files can be added.`,
    }),
    fieldCrashed: "The photos couldn't be shown. The rest of the form still works.",
    retry: "Try again",
    saveFailed: {
      title: "Photos couldn't be saved",
      description: "This browser may be out of storage space. Try fewer photos.",
    },
  },
  auth: {
    demoRequired:
      "Try the demo to create and edit trails. Your changes stay in this browser.",
    tryDemo: "Try the demo",
    notAuthor: "Only the account that posted this trail can edit it.",
  },
  login: {
    title: "Log in",
    intro: "For the site's owner.",
    demoPrompt: "Here to look around?",
    tryDemo: "Try the demo",
    usernameLabel: "Username",
    passwordLabel: "Password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    submit: "Log in",
    submitting: "Checking",
    errors: {
      usernameMissing: "Enter your username.",
      passwordMissing: "Enter your password.",
      failed: "Incorrect username or password. Or you probably don't exist.",
      notConfigured:
        "Owner sign-in isn't set up here: NEXT_PUBLIC_OWNER_PASSWORD_HASH is missing.",
    },
    welcome: (username: string) => ({
      title: `Hello, ${username}`,
      description: "You successfully logged in.",
    }),
    welcomeGuest: {
      title: "You're in the demo",
      description:
        "Create, edit and delete anything. It's all saved in this browser only.",
    },
  },
  demo: {
    title: "Demo mode",
    description:
      "You're signed in as a guest, so create, edit and delete anything. Changes are saved only in this browser and don't affect the real blog.",
    reset: "Reset demo",
    resetDone: {
      title: "Demo reset",
      description: "All trails are back to the originals.",
    },
  },
  logout: {
    title: "See ya friend 👋",
    description: "Successfully logged out",
  },
  demoExited: {
    title: "You've left the demo",
    description:
      "Your changes are still saved in this browser. Select New Trail or Edit to pick up where you left off.",
  },
  pageError: {
    heading: "This page hit a snag",
    body: "Something broke while showing it. Try again, or head back to the trails.",
    retry: "Try again",
    toTrails: "Go to trails",
  },
  notFound: {
    message: "I believe you are lost, friend",
    redirect: (seconds: number) => `Let's take you back home in ${seconds}...`,
  },
};
