import { Mail } from 'lucide-react';
import { footerData, type ContactPerson, type SocialLink } from '../content';

// Ikony z makiety (public/icons).
const socialIconImages: Partial<Record<SocialLink['name'], string>> = {
  linkedin: '/icons/linkedin.png',
  instagram: '/icons/instagram.png',
  facebook: '/icons/facebook.png',
};

const socialTrackLabel: Record<SocialLink['name'], string> = {
  linkedin: 'linkedin-wydarzenie',
  instagram: 'instagram-team-w4n',
  facebook: 'facebook-wydarzenie',
};

const ContactCard = ({ person }: { person: ContactPerson }) => {
  const personSlug = person.name.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-row gap-4 w-full lg:w-auto">
      <img
        src={person.photoUrl}
        alt={person.name}
        className="h-[120px] w-[120px] object-cover rounded-lg border border-kiss-ice flex-shrink-0 bg-[#1a1a2e]"
      />

      <div className="flex flex-col gap-3 min-w-0">
        <div className="flex flex-col gap-0.5 bg-kiss-lavender rounded-md px-2.5 py-1.5">
          <h3 className="text-[#050510] font-bold text-lg leading-tight">
            {person.name}
          </h3>
          <p className="text-[#050510]/80 text-xs leading-snug">{person.role}</p>
        </div>

        <div className="flex flex-col gap-1.5 pl-1">
          <a
            href={`mailto:${person.email}`}
            data-track={`email-${personSlug}`}
            className="flex items-center gap-2 text-kiss-lavender hover:text-white transition-colors text-xs group"
          >
            <Mail className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate group-hover:underline">{person.email}</span>
          </a>
          {person.linkedinUrl && (
            <a
              href={person.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track={`linkedin-${personSlug}`}
              className="flex items-center gap-2 text-kiss-lavender hover:text-white transition-colors text-xs"
            >
              <img src="/icons/linkedin.png" alt="" className="w-[18px] h-[18px] -m-0.5 flex-shrink-0" />
              <span className="truncate underline">
                {person.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '')}
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const SocialIcon = ({ link }: { link: SocialLink }) => {
  const image = socialIconImages[link.name];
  return (
    <a
      href={link.href}
      aria-label={link.name}
      data-track={socialTrackLabel[link.name]}
      target="_blank"
      rel="noreferrer noopener"
      className="block transition-opacity hover:opacity-70"
    >
      {image ? <img src={image} alt="" className="h-10 w-10" /> : null}
    </a>
  );
};

export const Footer = () => (
  <footer className="bg-kiss-footer pt-24 pb-12 border-t border-white/5">
    <div id="footer"></div>
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 font-sans text-center">
        Kontakt do organizatorów<span className="text-kiss-pink">.</span>
      </h2>

      <div className="flex flex-col md:flex-row md:justify-center gap-10 md:gap-24 mb-14 items-center md:items-start">
        {footerData.contacts.map((person, index) => (
          <ContactCard key={index} person={person} />
        ))}
      </div>

      <div className="flex justify-center gap-6 mb-8">
        {footerData.socials.filter((link) => link.href).map((link) => (
          <SocialIcon key={link.name} link={link} />
        ))}
      </div>

      <div className="h-px w-full max-w-[840px] mx-auto bg-white/10 mb-8" />

      <div className="flex flex-col items-center gap-3 text-center">
        {footerData.regulaminUrl && (
          <a
            href={footerData.regulaminUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="regulamin"
            className="text-white/70 hover:text-white text-sm underline underline-offset-2 transition-colors"
          >
            Regulamin wydarzenia
          </a>
        )}
        <div className="w-full text-white/50 text-sm font-sans">
          {footerData.copyright}
        </div>
      </div>
    </div>
  </footer>
);
