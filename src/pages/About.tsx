import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-24 mt-12">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About DHRB
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            DHRB is a revolutionary platform that empowers patients to take control of their health data.
            We leverage blockchain technology, AI processing, and user-friendly design to transform health
            record management.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground">
              Our mission is to create a secure, transparent, and patient-centric ecosystem for health data.
              We believe that patients should have full control over who can access their medical records and
              how their data is used.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
            <p className="text-muted-foreground">
              We envision a future where health data is seamlessly shared between patients, healthcare providers,
              and researchers, leading to better health outcomes and more efficient healthcare systems.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-foreground mb-6">Our Team</h2>
          <p className="text-muted-foreground">
            We are a team of experienced healthcare professionals, blockchain experts, and software engineers
            dedicated to building the future of health data management.
          </p>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
