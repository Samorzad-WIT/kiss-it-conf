export type SpeakerTag =
    | "AI"
    | "Cloud"
    | "Security"
    | "Frontend"
    | "Backend"
    | "Hacker";

export interface HeroData {
    systemStatus: string;
    title: string;
    year: string;
    subtitle: string;
    date: string;
    location: string;
    cta: string;
    ctaLink: string;
    conferenceDate: string; // ISO date string
    comingSoon: string; // napis pod datą/lokalizacją (np. "SZCZEGÓŁY JUŻ WKRÓTCE")
}

export interface Speaker {
    name: string;
    role: string;
    company: string;
    topic: string;
    description?: string;
    tags: string[];
    image: string;
}

export interface RoomTalk {
    title: string;
    speaker?: string;
    speakerLabel?: string;
    company?: string;
    description?: string;
    endTime?: string;
}

export interface AgendaTimeSlot {
    time: string;
    isBreak?: boolean;
    breakTitle?: string;
    isSpeech?: boolean;
    speechTitle?: string;
    /** Talk that spans all rooms (keynotes, panels) */
    allRooms?: RoomTalk;
    s1?: RoomTalk;
    s2?: RoomTalk;
    s3?: RoomTalk;
    s4?: RoomTalk;
    s5?: RoomTalk;
    s6?: RoomTalk;
    
}

export interface AgendaDay {
    id: string;
    label: string;
    slots: AgendaTimeSlot[];
}

export interface VenueInfo {
    sectionTitle: string;
    description: string;
    address: {
        street: string;
        city: string;
        building: string;
    };
    transport: {
        stop: string;
    };
    mapEmbedUrl: string;
}

export type PartnerTier = "diament" | "other";

export interface Partner {
    name: string;
    logo: string;
    url?: string;
    tier: PartnerTier;
}

export interface Patron {
    name: string;
    url: string;
    image: string;
}

export interface KoloNaukowe {
    name: string;
    url: string;
    logo: string;
    label: string;
}

export interface Bartery {
    name: string;
    url: string;
    logo: string;
}

export interface WhyAttendCard {
    /** Key referencing the icon component in WhyAttendSection */
    iconKey:
    | "knowledge"
    | "networking"
    | "practice"
    | "community"
    | "inspiration";
    title: string;
    description: string;
    accentColor: string;
    borderColor: string;
}

export interface NavLink {
    label: string;
    href: string;
}

export interface NavCta {
    label: string;
    href: string;
    variant: "outline" | "solid";
}

export interface ContactPerson {
    name: string;
    role: string;
    email: string;
    photoUrl: string;
    linkedinUrl?: string;
}

export interface SocialLink {
    name: "linkedin" | "instagram" | "facebook";
    href: string;
}

export interface FooterData {
    contacts: ContactPerson[];
    socials: SocialLink[];
    regulaminUrl: string;
    copyright: string;
}
