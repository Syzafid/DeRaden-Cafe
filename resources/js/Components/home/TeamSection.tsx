import { motion } from "framer-motion";
import { User, Twitter, Instagram, Linkedin } from "lucide-react";

interface TeamMember {
    id: number;
    name: string;
    role: string;
    bio: string;
    image?: string;
    twitter_link?: string;
    instagram_link?: string;
    linkedin_link?: string;
}

interface TeamSectionProps {
    teams?: TeamMember[];
}

const defaultTeam: TeamMember[] = [
    {
        id: 1,
        name: "Alexander Coffee",
        role: "Founder & Head Roaster",
        bio: "Berpengalaman lebih dari 15 tahun menjelajahi perkebunan kopi di seluruh dunia.",
        image: undefined,
        twitter_link: "#",
        instagram_link: "#",
        linkedin_link: "#"
    },
    {
        id: 2,
        name: "Sarah Barista",
        role: "Master Barista",
        bio: "Pemenang kompetisi Latte Art Nasional 2023 dengan sentuhan artistik yang unik.",
        image: undefined,
        twitter_link: "#",
        instagram_link: "#",
        linkedin_link: "#"
    },
    {
        id: 3,
        name: "Michael Pastry",
        role: "Executive Pastry Chef",
        bio: "Spesialis patisserie Prancis yang menghadirkan pendamping sempurna untuk kopi Anda.",
        image: undefined,
        twitter_link: "#",
        instagram_link: "#",
        linkedin_link: "#"
    }
];

const TeamSection = ({ teams = [] }: TeamSectionProps) => {
    const displayTeam = teams.length > 0 ? teams : defaultTeam;

    return (
        <section className="py-24 bg-secondary/10 relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4"
                    >
                        Tim Ahli Kami
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-muted-foreground max-w-lg mx-auto"
                    >
                        Orang-orang berdedikasi di balik setiap cangkir kopi yang Anda nikmati.
                    </motion.p>
                </div>

                <div className="flex flex-wrap justify-center gap-10">
                    {displayTeam.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="w-full md:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.67rem)] max-w-[400px] bg-background rounded-xl overflow-hidden shadow-lg border border-border group"
                        >
                            <div className="h-64 bg-secondary flex items-center justify-center relative overflow-hidden">
                                {member.image ? (
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                ) : (
                                    <User className="w-24 h-24 text-primary/40 group-hover:scale-110 transition-transform duration-500" />
                                )}
                                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                    <a href={member.twitter_link || "#"} className="p-2 bg-background rounded-full hover:bg-primary hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                                    <a href={member.instagram_link || "#"} className="p-2 bg-background rounded-full hover:bg-primary hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                                    <a href={member.linkedin_link || "#"} className="p-2 bg-background rounded-full hover:bg-primary hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                                </div>
                            </div>
                            <div className="p-8 text-center">
                                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                                    {member.name}
                                </h3>
                                <p className="text-primary font-medium mb-4 uppercase text-xs tracking-wider">
                                    {member.role}
                                </p>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {member.bio}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
