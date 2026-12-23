import RegisterContact from "../components/RegisterContact/RegisterContact";
import ContactInfo from "../components/RegisterContact/ContactInfo";

const Contact = () => {
  return (
    <>
      <section className="border-b border-sand/70 bg-cream-soft/80 py-10 sm:py-14">
        <div className="container-page">
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Contáctanos
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Escríbenos por WhatsApp o déjanos tus datos y nos pondremos en
            contacto contigo.
          </p>
        </div>
      </section>

      <section
        aria-label="Formas de contacto"
        className="pb-16 pt-10 sm:pb-20 sm:pt-12"
      >
        <div className="container-page grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-start">
          <RegisterContact />
          <ContactInfo />
        </div>
      </section>
    </>
  );
};

export default Contact;
