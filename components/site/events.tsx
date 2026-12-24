"use client";

import { forwardRef, useEffect, useId, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarDays,
  Check,
  Clock,
  Coffee,
  Flame,
  Footprints,
  GraduationCap,
  LoaderCircle,
  MapPin,
  User,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { trackCta, whatsappLink } from "@/lib/leads";
import { usePersona } from "@/lib/persona";
import { searchCities as searchCitiesFn, submitEventRegistration } from "@/lib/server-fns";

export type EventItem = {
  id: string;
  title: string;
  tagline?: string;
  description: string;
  icon?: LucideIcon;
  category?: string;
  format: string;
  duration?: string;
  nextDate: string;
  nextTime: string;
  timezone: string;
  audience?: string;
  spotsLeft?: number;
  image?: string;
  photo?: string;
  hostName?: string;
};

type CityOption = {
  id?: string;
  city: string;
  state?: string;
  country?: string;
};

type SubmitResult = { ok?: boolean; error?: string };

/** Hosts whose file links are served through the event image proxy. */
const EVENT_IMAGE_HOSTS = new Set(["dinero.unionstack.in", "files.unionstack.in", "files.unionstack.link"]);

/** The live site resizes event artwork here. Called directly, never proxied through this app. */
const EVENT_IMAGE_ENDPOINT = "https://mastersunion.org/api/public/event-image";

/** Rewrites a file-host image URL to the event image endpoint. Other URLs are returned unchanged. */
export function resolveEventImage(url: string): string {
  try {
    const parsed = new URL(url);
    if (
      parsed.protocol === "https:" &&
      EVENT_IMAGE_HOSTS.has(parsed.hostname) &&
      /^\/f\/[\w-]+$/.test(parsed.pathname)
    ) {
      return `${EVENT_IMAGE_ENDPOINT}?source=${encodeURIComponent(parsed.href)}`;
    }
  } catch {
    // Not an absolute URL, so it is used as given.
  }
  return url;
}

export const fallbackEvents: EventItem[] = [
  {
    id: "chai-alum",
    title: "Chai with an Alum",
    tagline: "Honest answers over a casual cup.",
    description: "A recent grad walks you through their first year, the workload, the cohort, and what surprised them.",
    icon: Coffee,
    format: "Virtual",
    duration: "45 min",
    nextDate: "2026-07-08",
    nextTime: "06:00 PM",
    timezone: "IST",
    audience: "Students & parents",
    spotsLeft: 12,
  },
  {
    id: "parents-speak",
    title: "Parents Speak",
    tagline: "Hear it from the families who went through it.",
    description:
      "Current and past parents share what worried them, how the transition worked, and the ROI they saw.",
    icon: UsersRound,
    format: "Virtual",
    duration: "60 min",
    nextDate: "2026-07-11",
    nextTime: "11:00 AM",
    timezone: "IST",
    audience: "Parents & guardians",
    spotsLeft: 8,
  },
  {
    id: "campus-walk",
    title: "Campus Walkthrough",
    tagline: "See the spaces where the learning happens.",
    description:
      "A guided tour of the Gurugram campus, labs, studios and hostel blocks, led by a current student.",
    icon: Footprints,
    format: "In-person",
    duration: "90 min",
    nextDate: "2026-07-12",
    nextTime: "10:00 AM",
    timezone: "IST",
    audience: "Prospective students",
    spotsLeft: 15,
  },
  {
    id: "faculty-fireside",
    title: "Faculty Fireside",
    tagline: "A 1:1 conversation with a professor.",
    description:
      "Bring your doubts about curriculum, careers or specialisation. 15 minutes, no pitch, just clarity.",
    icon: Flame,
    format: "Virtual",
    duration: "30 min",
    nextDate: "2026-07-09",
    nextTime: "05:00 PM",
    timezone: "IST",
    audience: "Serious applicants",
    spotsLeft: 6,
  },
  {
    id: "admissions-office-hours",
    title: "Admissions Office Hours",
    tagline: "A private 1:1 with the admissions team.",
    description:
      "Bring your application, eligibility, documents or fee questions. No group, no script, just direct answers.",
    icon: User,
    format: "Virtual",
    duration: "20 min",
    nextDate: "2026-07-10",
    nextTime: "04:00 PM",
    timezone: "IST",
    audience: "Applicants",
    spotsLeft: 10,
  },
  {
    id: "cohort-preview",
    title: "Cohort Preview Day",
    tagline: "Sit in a real class and ask the cohort anything.",
    description:
      "Attend a live session on campus, meet the current batch, and get an honest read on the culture.",
    icon: GraduationCap,
    format: "In-person",
    duration: "120 min",
    nextDate: "2026-07-18",
    nextTime: "10:00 AM",
    timezone: "IST",
    audience: "Serious applicants",
    spotsLeft: 20,
  },
];

const GRADE_OPTIONS = [
  "Studying in 12th",
  "Passed 12th in 2026/2025",
  "Passed 12th before 2025",
  "Studying in 11th or below",
] as const;

const UNDERGRADUATE_PATTERN = /\b(?:undergraduate|ug|b\.?tech|b\.?sc)\b/i;

function isUndergraduateCategory(category: string | undefined): boolean {
  return UNDERGRADUATE_PATTERN.test((category ?? "").trim());
}

/** Formats an ISO date (YYYY-MM-DD) as "08 Jul 2026". */
export function formatEventDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function normaliseCityQuery(value: string): string {
  return value.replace(/\s+/g, " ").trim().slice(0, 60);
}

function formatRegion(city: CityOption): string {
  return [city.state, city.country].filter(Boolean).join(", ");
}

function formatCityLabel(city: CityOption): string {
  return [city.city, formatRegion(city)].filter(Boolean).join(", ");
}

function digitsOnlyPhone(value: string): string {
  const trimmed = value.trim();
  let digits = trimmed.replace(/\D/g, "");
  if ((trimmed.startsWith("+") && digits.startsWith("91")) || (digits.length === 12 && digits.startsWith("91"))) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return digits;
}

function phoneError(value: string): string | null {
  if (/[^\d+\s-]/.test(value.trim())) return "Mobile number can only contain digits";
  const digits = digitsOnlyPhone(value);
  if (!digits) return "Please enter your mobile number";
  if (digits.length > 10) return "Mobile number can't be more than 10 digits";
  if (digits.length < 10) return "Mobile number must be 10 digits";
  return /^[6-9]/.test(digits) ? null : "Please enter a valid Indian mobile number";
}

function formatPhoneInput(value: string): string {
  let text = value.replace(/[^\d+\s-]/g, "");
  const digits = text.replace(/\D/g, "");
  if (!text.trim().startsWith("+") && digits.length === 12 && digits.startsWith("91")) {
    text = `+91 ${digits.slice(2)}`;
  }
  const prefixMatch = text.match(/^\s*\+\s*(?:9\s*1?)?[\s-]?/);
  const prefix = prefixMatch ? prefixMatch[0] : "";
  const rest = text.slice(prefix.length).replace(/\+/g, "");
  let count = 0;
  let body = "";
  for (const char of rest) {
    if (/\d/.test(char)) {
      if (count === 10) break;
      count += 1;
    }
    body += char;
  }
  return prefix + body;
}

/** Shape of the registration payload. Validated on the server; kept here as the contract for it. */
export const registrationPayloadSchema = z
  .object({
    eventId: z.string().trim().min(1).max(100),
    eventName: z.string().trim().min(1).max(300),
    category: z.string().trim().max(60).optional(),
    format: z.string().trim().max(40).optional(),
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(255),
    mobile: z
      .string()
      .trim()
      .max(20)
      .refine((value) => phoneError(value) === null, "Mobile number must be exactly 10 digits"),
    currentGrade: z.enum(GRADE_OPTIONS).or(z.literal("")).optional(),
    city: z.string().trim().max(100).optional(),
    state: z.string().trim().max(100).optional(),
    country: z.string().trim().max(100).optional(),
    consent: z.literal(true),
    pageUrl: z.string().max(2000).optional(),
    utm: z.record(z.string(), z.string().max(300)).optional(),
    device: z.enum(["desktop", "mobile", "tablet"]).optional(),
  })
  .refine((value) => !isUndergraduateCategory(value.category) || !!value.currentGrade, {
    message: "Please select your current grade/class",
    path: ["currentGrade"],
  })
  .refine((value) => !isUndergraduateCategory(value.category) || (value.city ?? "").length >= 2, {
    message: "Please enter your city",
    path: ["city"],
  });

const registrationFormSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name").max(100),
    email: z.string().trim().email("Please enter a valid email address").max(255),
    phone: z.string().superRefine((value, ctx) => {
      const message = phoneError(value);
      if (message) ctx.addIssue({ code: z.ZodIssueCode.custom, message });
    }),
    currentGrade: z
      .string()
      .refine((value) => value === "" || GRADE_OPTIONS.some((option) => option === value), "Please select your current grade/class"),
    city: z.string().trim().max(100),
    consent: z.boolean().refine((value) => value, "Please accept the consent to continue"),
    isUndergraduate: z.boolean(),
  })
  .superRefine((values, ctx) => {
    if (values.isUndergraduate) {
      if (!values.currentGrade) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["currentGrade"],
          message: "Please select your current grade/class",
        });
      }
      if (values.city.trim().length < 2) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["city"], message: "Please enter your city" });
      }
    }
  });

type RegistrationValues = z.infer<typeof registrationFormSchema>;

type CityLookup = { cities: CityOption[]; error?: string };

// City search is a local stand-in (see lib/server-fns), so suggestions stay empty for now.
async function searchCities(query: string): Promise<CityLookup> {
  return searchCitiesFn(query);
}

const CITY_SEARCH_DEBOUNCE_MS = 250;
const cityCache = new Map<string, CityOption[]>();

type CityAutocompleteProps = Omit<
  React.ComponentPropsWithoutRef<typeof Input>,
  "value" | "onChange" | "onSelect" | "onBlur"
> & {
  value: string;
  onChange: (value: string) => void;
  onSelect?: (city: CityOption | null) => void;
  onBlur?: () => void;
};

const CityAutocomplete = forwardRef<HTMLInputElement, CityAutocompleteProps>(function CityAutocomplete(
  { value, onChange, onSelect, onBlur, name, placeholder = "Enter your city", className, id, ...rest },
  ref,
) {
  const listboxId = useId();
  const [cities, setCities] = useState<CityOption[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [searchText, setSearchText] = useState("");
  const [settledQuery, setSettledQuery] = useState("");
  const requestRef = useRef(0);

  useEffect(() => {
    const query = normaliseCityQuery(searchText);
    if (query.length < 2) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- clears suggestions when the debounced search input is too short
      setCities([]);
      setLoading(false);
      return;
    }

    const cached = cityCache.get(query.toLowerCase());
    if (cached) {
      setCities(cached);
      setSettledQuery(query);
      setLoading(false);
      return;
    }

    const requestId = ++requestRef.current;
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const result = await searchCities(query);
        if (!result.error) cityCache.set(query.toLowerCase(), result.cities);
        if (requestId === requestRef.current) setCities(result.cities);
      } catch {
        if (requestId === requestRef.current) setCities([]);
      } finally {
        if (requestId === requestRef.current) {
          setSettledQuery(query);
          setLoading(false);
        }
      }
    }, CITY_SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchText]);

  // Reset the highlighted option whenever the suggestion list changes (adjusted during render, not in an effect).
  const [citiesSeen, setCitiesSeen] = useState(cities);
  if (citiesSeen !== cities) {
    setCitiesSeen(cities);
    setActiveIndex(-1);
  }

  const choose = (city: CityOption) => {
    onChange(formatCityLabel(city));
    onSelect?.(city);
    setSearchText("");
    setMenuOpen(false);
  };

  const query = normaliseCityQuery(searchText);
  const noMatch = !loading && cities.length === 0 && settledQuery === query;
  const showMenu = menuOpen && query.length >= 2 && (loading || cities.length > 0 || noMatch);

  return (
    <div className="city-search">
      <Input
        ref={ref}
        id={id}
        name={name}
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        role="combobox"
        aria-expanded={showMenu}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined}
        className={className}
        {...rest}
        onChange={(event) => {
          onChange(event.target.value);
          onSelect?.(null);
          setSearchText(event.target.value);
          setMenuOpen(true);
        }}
        onFocus={() => value && setMenuOpen(true)}
        onBlur={() => {
          setMenuOpen(false);
          onBlur?.();
        }}
        onKeyDown={(event) => {
          if (!showMenu || cities.length === 0) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((index) => (index + 1) % cities.length);
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((index) => (index <= 0 ? cities.length - 1 : index - 1));
          } else if (event.key === "Enter" && activeIndex >= 0) {
            event.preventDefault();
            choose(cities[activeIndex]);
          } else if (event.key === "Escape") {
            event.stopPropagation();
            setMenuOpen(false);
          }
        }}
      />
      {loading && (
        <LoaderCircle className="city-search__spinner" />
      )}
      {showMenu && (
        <ul
          id={listboxId}
          role="listbox"
          className="city-search__menu"
        >
          {cities.length === 0 ? (
            <li className="city-search__status">
              {noMatch ? "No suggestions, just type your city." : "Searching cities…"}
            </li>
          ) : (
            cities.map((city, index) => (
              <li
                key={`${city.id}-${index}`}
                id={`${listboxId}-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                onMouseDown={(event) => {
                  event.preventDefault();
                  choose(city);
                }}
                onMouseEnter={() => setActiveIndex(index)}
                className={cn(
                  "city-search__option",
                  index === activeIndex && "city-search__option--active",
                )}
              >
                <MapPin className="city-search__option-icon" />
                <span className="city-search__option-label">{formatCityLabel(city)}</span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
});

const FIELD_INPUT_CLASS = "event-form__field";

const TEXT_FIELDS = [
  ["name", "Full Name", "Enter your full name", "text"],
  ["email", "Email Address", "Enter your email address", "email"],
  ["phone", "Mobile Number", "+91 9876543210", "tel"],
] as const;

const GRADIENT_STYLE = "event-register__gradient";

type EventRegistrationFormProps = {
  sessionId?: string;
  sessions?: EventItem[];
  showSession?: boolean;
  onDone?: () => void;
  doneLabel?: string;
  stacked?: boolean;
};

export function EventRegistrationForm({
  sessionId,
  sessions,
  showSession = false,
  onDone,
  doneLabel = "Close",
  stacked = false,
}: EventRegistrationFormProps) {
  const [done, setDone] = useState(false);
  const [selectedCity, setSelectedCity] = useState<CityOption | null>(null);
  const eventList = sessions ?? fallbackEvents;
  const selectedEvent = eventList.find((event) => event.id === sessionId) ?? eventList[0];
  const isUndergrad = isUndergraduateCategory(selectedEvent?.category);
  const { stage } = usePersona();

  const form = useForm<RegistrationValues>({
    resolver: zodResolver(registrationFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      currentGrade: "",
      city: "",
      consent: false,
      isUndergraduate: isUndergrad,
    },
  });

  useEffect(() => {
    form.setValue("isUndergraduate", isUndergrad);
  }, [form, isUndergrad]);

  const [submitError, setSubmitError] = useState<string | null>(null);

  const onSubmit = async (values: RegistrationValues) => {
    trackCta("event-register-submit", { event_title: selectedEvent?.title });
    setSubmitError(null);
    if (!selectedEvent) {
      setSubmitError("Please choose an event to register for.");
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    params.forEach((value, key) => {
      if (/^(utm_|gclid$|fbclid$)/.test(key)) utm[key] = value.slice(0, 300);
    });
    const width = window.innerWidth;
    const cityMatchesSelection =
      isUndergrad && selectedCity !== null && formatCityLabel(selectedCity) === values.city.trim();

    try {
      const result: SubmitResult = await submitEventRegistration({
        eventId: selectedEvent.id,
        eventName: selectedEvent.title,
        category: selectedEvent.category,
        format: selectedEvent.format,
        name: values.name,
        email: values.email,
        mobile: values.phone,
        currentGrade: isUndergrad ? values.currentGrade : "",
        city: isUndergrad ? (cityMatchesSelection && selectedCity ? selectedCity.city : values.city) : "",
        ...(cityMatchesSelection && selectedCity ? { state: selectedCity.state, country: selectedCity.country } : {}),
        consent: true,
        pageUrl: window.location.href.slice(0, 2000),
        utm,
        device: width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop",
      });
      if (result.ok) {
        trackCta("event-register-success", { event_title: selectedEvent?.title });
        setDone(true);
      } else {
        setSubmitError(result.error ?? "Registration failed. Please try again.");
      }
    } catch {
      setSubmitError("Registration failed. Please try again.");
    }
  };

  return (
    <div>
      {showSession && selectedEvent && !done && (
        <div className="event-summary">
          <span className={`event-summary__badge ${GRADIENT_STYLE}`}>
            <GraduationCap className="event-summary__badge-icon" />
          </span>
          <div className="event-summary__text">
            <p className="event-summary__name">{selectedEvent.title}</p>
            {selectedEvent.nextDate && (
              <p className="event-summary__date">{formatEventDate(selectedEvent.nextDate)}</p>
            )}
          </div>
        </div>
      )}

      {done ? (
        <div className="event-register__done">
          <div className={`event-register__done-badge ${GRADIENT_STYLE}`}>
            <Check className="event-register__done-icon" strokeWidth={3} />
          </div>
          <h3 className="event-register__done-title">{"You're on the list"}</h3>
          <p className="event-register__done-text">
            {"Check your inbox for the invite. If you don't see it, check spam or WhatsApp."}
          </p>
          <Button
            type="button"
            onClick={() => {
              setDone(false);
              form.reset();
              onDone?.();
            }}
            className="event-form__done-button"
          >
            {doneLabel}
          </Button>
        </div>
      ) : (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className={stacked ? "event-form--stacked" : "event-form--grid"}
          >
            {TEXT_FIELDS.map(([name, label, placeholder, type]) => (
              <FormField
                key={name}
                control={form.control}
                name={name}
                render={({ field }) => (
                  <FormItem className={name === "phone" && !isUndergrad ? "event-form__item--wide" : undefined}>
                    <FormLabel className="event-form__label">{label} *</FormLabel>
                    <FormControl>
                      <Input
                        type={type}
                        placeholder={placeholder}
                        className={FIELD_INPUT_CLASS}
                        {...field}
                        {...(name === "phone"
                          ? {
                              inputMode: "tel" as const,
                              onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
                                field.onChange(formatPhoneInput(event.target.value)),
                            }
                          : {})}
                      />
                    </FormControl>
                    <FormMessage className="event-form__message" />
                  </FormItem>
                )}
              />
            ))}

            {isUndergrad && (
              <FormField
                control={form.control}
                name="currentGrade"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="event-form__label">
                      Select Your Current Grade/Class *
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className={FIELD_INPUT_CLASS}>
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="event-form__select-menu">
                        {GRADE_OPTIONS.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage className="event-form__message" />
                  </FormItem>
                )}
              />
            )}

            {isUndergrad && (
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem className="event-form__item--wide">
                    <FormLabel className="event-form__label">City *</FormLabel>
                    <FormControl>
                      <CityAutocomplete
                        ref={field.ref}
                        name={field.name}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        onSelect={(city) => {
                          setSelectedCity(city);
                          if (city) form.clearErrors("city");
                        }}
                        className={FIELD_INPUT_CLASS}
                      />
                    </FormControl>
                    <FormMessage className="event-form__message" />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="consent"
              render={({ field }) => (
                <FormItem className="event-form__item--wide">
                  <div className="event-form__consent">
                    <FormControl>
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={(event) => field.onChange(event.target.checked)}
                        className="event-form__checkbox"
                        id="admissions-consent"
                      />
                    </FormControl>
                    <label htmlFor="admissions-consent" className="event-form__consent-text">
                      {"I authorize Masters' Union University and its affiliates to process my personal data to send me information about programs related to my application, admission, or enrollment through digital channels (including email, phone calls, RCS, SMS, and WhatsApp), in accordance with Masters’ Union "}
                      <a
                        href="/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="event-form__consent-link"
                      >
                        Privacy Policy
                      </a>
                      {", "}
                      <a
                        href="/cookie-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="event-form__consent-link"
                      >
                        Cookie Policy
                      </a>
                      {", and "}
                      <a
                        href="/terms-and-conditions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="event-form__consent-link"
                      >
                        Terms & Conditions
                      </a>
                      {". I may withdraw my consent at any time by replying STOP, UNSUBSCRIBE, or HELP for assistance."}
                    </label>
                  </div>
                  <FormMessage className="event-form__message" />
                </FormItem>
              )}
            />

            {submitError && (
              <>
                <p role="alert" className="event-form__submit-error">
                  {submitError}
                </p>
                <p className="event-form__rescue">
                  <a
                    href={whatsappLink("events", stage, selectedEvent ? `Session: ${selectedEvent.title}` : undefined)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackCta("event-register-whatsapp", { event_title: selectedEvent?.title })}
                    className="event-form__rescue-link"
                  >
                    {"Or register on WhatsApp and we'll sign you up."}
                  </a>
                </p>
              </>
            )}

            <div className="event-form__submit-row">
              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="cta-gradient-pill event-form__submit"
              >
                {form.formState.isSubmitting ? "Registering…" : "Confirm registration"}
              </button>
            </div>
          </form>
        </Form>
      )}
    </div>
  );
}

export function EventRegistrationDialog({
  open,
  onOpenChange,
  defaultSessionId,
  sessions,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultSessionId?: string;
  sessions?: EventItem[];
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-native-scroll
        className="admissions-connect-dialog event-register__dialog"
      >
        <div className="event-register__accent" />
        <div className="event-register__body">
          <DialogHeader className="event-register__header">
            <DialogTitle className="event-register__title">
              Register for a session
            </DialogTitle>
            <DialogDescription className="event-register__description">
              {"Save your spot, it takes under a minute."}
            </DialogDescription>
          </DialogHeader>
          <EventRegistrationForm
            key={defaultSessionId ?? "default"}
            sessionId={defaultSessionId}
            sessions={sessions}
            showSession
            onDone={() => onOpenChange(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

function sessionDateParts(event: EventItem) {
  const date = new Date(`${event.nextDate}T00:00:00`);
  return {
    day: date.getDate(),
    month: date.toLocaleString("en-US", { month: "short" }),
    weekday: date.toLocaleString("en-US", { weekday: "short" }),
  };
}

function sessionTimeLabel(event: EventItem): string {
  return event.nextTime
    ? `${event.nextTime}${event.timezone ? ` ${event.timezone}` : ""}`
    : "Time to be announced";
}

function HostedBy({ name, className = "" }: { name: string; className?: string }) {
  return (
    <p className={`event-summary__host ${className}`}>
      <span className="event-summary__host-label">Hosted by</span>
      <span
        className="event-summary__host-name"
        style={{ fontFamily: "Fraunces, Georgia, ui-serif, serif" }}
      >
        {name}
      </span>
    </p>
  );
}

function ConnectEventAside({ event }: { event: EventItem }) {
  const { day, month, weekday } = sessionDateParts(event);
  const image = event.image ?? event.photo;

  return (
    <aside className="event-summary__aside">
      <div className="event-summary__sticky">
        <div className="event-summary__media">
          {image ? (
            <img src={resolveEventImage(image)} alt="" decoding="async" className="event-summary__image" />
          ) : (
            <div className="event-summary__image-placeholder">
              <CalendarDays className="event-summary__image-icon" aria-hidden="true" />
            </div>
          )}
        </div>
        <div className="event-summary__details">
          <div className="event-summary__date-block">
            <span className="event-summary__day">{day}</span>
            <span className="event-summary__month-block">
              <span className="ay-mono event-summary__month">{month}</span>
              <span className="ay-mono event-summary__weekday">{weekday}</span>
            </span>
          </div>
          <div className="event-summary__text">
            <span className="ay-mono event-summary__category">{event.category}</span>
            <p className="event-summary__title">
              {event.title}
            </p>
            {event.hostName && (
              <div className="event-summary__host-row">
                <HostedBy name={event.hostName} />
              </div>
            )}
            <div className="event-summary__meta">
              <span className="event-summary__meta-item">
                <Clock className="event-summary__meta-icon" aria-hidden="true" />
                {sessionTimeLabel(event)}
              </span>
              <span className="event-summary__meta-item">
                <MapPin className="event-summary__meta-icon" aria-hidden="true" />
                {event.format}
                {event.duration ? ` · ${event.duration}` : ""}
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function ConnectRegistrationDialog({
  event,
  events,
  onClose,
}: {
  event?: EventItem | null;
  events?: EventItem[];
  onClose: () => void;
}) {
  return (
    <Dialog
      open={!!event}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      {event && (
        <DialogContent className="connect-dialog connect-page school-page event-register__connect">
          <div className="event-register__split">
            <ConnectEventAside event={event} />
            <div className="event-register__panel">
              <span className="ay-mono event-register__eyebrow">Register · free</span>
              <DialogTitle className="event-register__heading">
                Save your <span className="ay-serif event-register__heading-accent">spot.</span>
              </DialogTitle>
              <DialogDescription className="event-register__lede">
                It takes under a minute.
              </DialogDescription>
              <div className="event-register__form-wrap">
                <EventRegistrationForm
                  key={event.id}
                  sessionId={event.id}
                  sessions={events}
                  onDone={onClose}
                  doneLabel="Done"
                  stacked
                />
              </div>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
