import * as React from "react";

export interface TimezoneOption {
  value: string;
  label: string;
  offsetLabel: string;
  offsetMinutes: number;
}

const BASE_TIMEZONES = [
  "UTC",
  "Pacific/Honolulu",
  "America/Anchorage",
  "America/Los_Angeles",
  "America/Denver",
  "America/Chicago",
  "America/New_York",
  "America/Toronto",
  "America/Sao_Paulo",
  "Atlantic/Azores",
  "Europe/London",
  "Africa/Lagos",
  "Europe/Berlin",
  "Europe/Paris",
  "Africa/Cairo",
  "Africa/Johannesburg",
  "Europe/Istanbul",
  "Asia/Riyadh",
  "Asia/Dubai",
  "Asia/Karachi",
  "Asia/Kolkata",
  "Asia/Dhaka",
  "Asia/Bangkok",
  "Asia/Singapore",
  "Asia/Hong_Kong",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Australia/Sydney",
  "Pacific/Auckland",
];

function getUtcOffsetInfo(
  timeZone: string,
  referenceDate: Date,
): { offsetLabel: string; offsetMinutes: number } {
  if (timeZone === "UTC") {
    return { offsetLabel: "UTC+00:00", offsetMinutes: 0 };
  }

  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      timeZoneName: "longOffset",
    }).formatToParts(referenceDate);

    const rawOffset = parts.find((part) => part.type === "timeZoneName")?.value ?? "GMT";
    if (rawOffset === "GMT" || rawOffset === "UTC") {
      return { offsetLabel: "UTC+00:00", offsetMinutes: 0 };
    }

    const match = rawOffset.match(/^GMT([+-])(\d{2}):(\d{2})$/);
    if (match) {
      const sign = match[1] === "-" ? -1 : 1;
      const hours = Number.parseInt(match[2] ?? "0", 10);
      const minutes = Number.parseInt(match[3] ?? "0", 10);
      return {
        offsetLabel: `UTC${match[1]}${match[2]}:${match[3]}`,
        offsetMinutes: sign * (hours * 60 + minutes),
      };
    }
  } catch {
    // Fallback if runtime rejects an unrecognized IANA zone
  }

  return { offsetLabel: "UTC+00:00", offsetMinutes: 0 };
}

function buildOptionsFromZones(zones: string[], referenceDate: Date): TimezoneOption[] {
  const uniqueZones = Array.from(new Set(["UTC", ...zones]));

  const options = uniqueZones.map((zone) => {
    const { offsetLabel, offsetMinutes } = getUtcOffsetInfo(zone, referenceDate);
    return {
      value: zone,
      offsetLabel,
      offsetMinutes,
      label: `${zone} (${offsetLabel})`,
    };
  });

  options.sort((a, b) => {
    if (a.value === "UTC") return -1;
    if (b.value === "UTC") return 1;
    if (a.offsetMinutes !== b.offsetMinutes) {
      return a.offsetMinutes - b.offsetMinutes;
    }
    return a.value.localeCompare(b.value);
  });

  return options;
}

let cachedAllOptions: TimezoneOption[] | null = null;
let cachedBaseOptions: TimezoneOption[] | null = null;

function getBaseTimezoneOptions(): TimezoneOption[] {
  if (!cachedBaseOptions) {
    cachedBaseOptions = buildOptionsFromZones(BASE_TIMEZONES, new Date());
  }
  return cachedBaseOptions;
}

export function getAllTimezoneOptions(): TimezoneOption[] {
  if (cachedAllOptions) {
    return cachedAllOptions;
  }

  let runtimeZones: string[] = [];
  try {
    if (typeof Intl.supportedValuesOf === "function") {
      runtimeZones = Intl.supportedValuesOf("timeZone");
    }
  } catch {
    runtimeZones = [];
  }

  cachedAllOptions = buildOptionsFromZones([...BASE_TIMEZONES, ...runtimeZones], new Date());
  return cachedAllOptions;
}

/**
 * Hydration-safe hook: renders deterministic base world timezones during SSR and
 * initial hydration, then populates all 400+ runtime IANA timezones after mount.
 */
export function useTimezoneOptions(currentValue?: string): TimezoneOption[] {
  const [options, setOptions] = React.useState<TimezoneOption[]>(() => {
    const base = getBaseTimezoneOptions();
    if (currentValue && !base.some((opt) => opt.value === currentValue)) {
      return buildOptionsFromZones([...BASE_TIMEZONES, currentValue], new Date());
    }
    return base;
  });

  React.useEffect(() => {
    const all = getAllTimezoneOptions();
    if (currentValue && !all.some((opt) => opt.value === currentValue)) {
      setOptions(buildOptionsFromZones([...all.map((opt) => opt.value), currentValue], new Date()));
    } else {
      setOptions(all);
    }
  }, [currentValue]);

  return options;
}

export function formatTimezoneWithOffset(timeZone: string): string {
  const { offsetLabel } = getUtcOffsetInfo(timeZone, new Date());
  return `${timeZone} (${offsetLabel})`;
}
