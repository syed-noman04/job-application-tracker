export const STATUS_OPTIONS = [
  "Applied",
  "Wishlist",
  "Assessment",
  "Interview",
  "Offer",
  "Rejected",
  "Withdrawn",
];

export const INITIAL_FORM = {
  role: "",
  company: "",
  location: "",
  status: STATUS_OPTIONS[0],
};

export const APPLICATIONS_STORAGE_KEY = "careertrack-applications";