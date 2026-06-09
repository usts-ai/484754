import { motion } from 'framer-motion';

const socialLinks = [
  { name: 'Instagram', icon: 'IG' },
  { name: 'Pinterest', icon: 'PI' },
  { name: 'TikTok', icon: 'TK' },
  { name: 'LinkedIn', icon: 'IN' },
];

const footerLinks = [
  { title: 'Produit', links: ['Questionnaire', 'Formulation', 'Essai virtuel', 'Commander'] },
  { title: 'Entreprise', links: ['A propos', 'Notre atelier', 'Carrières', 'Presse'] },
  { title: 'Support', links: ['FAQ', 'Contact', 'Livraison', 'Retours'] },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#667eea]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#764ba2]/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
                  <span className="text-white text-sm font-bold">IA</span>
                </div>
                <span className="text-white font-light text-xl tracking-widest">
                  ESSENCE<span className="font-semibold text-[#FFD1DC]">IA</span>
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed max-w-sm">
                L intelligence artificielle au service de votre signature olfactive unique.
                Creez, explorez et partagez votre parfum sur mesure.
              </p>
            </motion.div>

            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{
                    scale: 1.15,
                    backgroundColor: 'rgba(255,209,220,0.2)',
                    borderColor: 'rgba(255,209,220,0.5)',
                  }}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 text-xs font-medium transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((section, si) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: si * 0.1 }}
            >
              <h4 className="text-white font-medium mb-4 text-sm tracking-wider uppercase">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-white/40 text-sm hover:text-[#FFD1DC] transition-colors inline-block"
                      whileHover={{ x: 4 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-white/30 text-xs">
            2026 EssenceIA. Tous droits reserves.
          </p>
          <div className="flex gap-6">
            {['Mentions legales', 'Confidentialite', 'CGV'].map((item) => (
              <motion.a
                key={item}
                href="#"
                className="text-white/30 text-xs hover:text-white/60 transition-colors"
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
