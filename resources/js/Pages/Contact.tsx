import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ContactSetting {
  address: string;
  hours_weekday: string;
  hours_weekend: string;
  whatsapp_number: string;
  maps_embed_url: string;
}

interface ContactProps {
  contactSetting?: ContactSetting;
}

const Contact = ({ contactSetting }: ContactProps) => {
  const address = contactSetting?.address || "Jl. Kopi Nusantara No. 123\nMenteng, Jakarta Pusat 10310";
  const hoursWeekday = contactSetting?.hours_weekday || "Senin - Jumat: 07:00 - 22:00";
  const hoursWeekend = contactSetting?.hours_weekend || "Sabtu - Minggu: 08:00 - 23:00";
  const whatsappNumber = contactSetting?.whatsapp_number || "6281234567890";
  const mapsUrl = contactSetting?.maps_embed_url || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.6664!2d106.8346!3d-6.1944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTEnMzkuOCJTIDEwNsKwNTAnMDQuNiJF!5e0!3m2!1sen!2sid!4v1234567890";

  const whatsappMessage = encodeURIComponent("Halo, saya ingin bertanya tentang De Raden.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <Layout>
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-5">
              Hubungi Kami
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed">
              Kunjungi kedai kami atau hubungi melalui WhatsApp.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-14 max-w-5xl mx-auto"
          >
            {/* Contact Info */}
            <div className="space-y-10">
              {/* Address */}
              <motion.div variants={item} className="flex gap-5">
                <div className="flex-shrink-0 w-14 h-14 bg-secondary rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                    Alamat
                  </h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {address}
                  </div>
                </div>
              </motion.div>

              {/* Hours */}
              <motion.div variants={item} className="flex gap-5">
                <div className="flex-shrink-0 w-14 h-14 bg-secondary rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                    Jam Operasional
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {hoursWeekday}
                    <br />
                    {hoursWeekend}
                  </p>
                </div>
              </motion.div>

              {/* WhatsApp */}
              <motion.div variants={item} className="flex gap-5">
                <div className="flex-shrink-0 w-14 h-14 bg-secondary rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-foreground mb-2">
                    WhatsApp
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    +{whatsappNumber.startsWith('62') ? whatsappNumber.replace(/(\d{2})(\d{3})(\d{4})(\d+)/, '$1 $2-$3-$4') : whatsappNumber}
                  </p>
                  <Button variant="hero" size="lg" asChild className="transition-all hover:scale-105">
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      Chat via WhatsApp
                    </a>
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Map */}
            <motion.div
              variants={item}
              className="rounded-xl overflow-hidden border border-border shadow-sm h-96 lg:h-auto"
            >
              <iframe
                src={mapsUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "380px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi De Raden"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
