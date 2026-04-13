import { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Politique de cookies",
};

export default function PolitiqueCookies() {
  return (
    <>
      <PageHero
        title="Politique de cookies"
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Politique de cookies" },
        ]}
      />

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 lg:px-6">
          <div className="prose prose-gray max-w-none space-y-8">
            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                1. Qu&apos;est-ce qu&apos;un cookie ?
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur,
                tablette, smartphone) lors de la visite d&apos;un site web. Il permet au site
                de mémoriser des informations sur votre visite, comme votre langue préférée
                et d&apos;autres paramètres.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                2. Les cookies que nous utilisons
              </h2>
              <div className="space-y-4">
                <div className="p-4 bg-light rounded-lg">
                  <h3 className="font-heading font-bold text-dark mb-2">
                    Cookies essentiels
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Ces cookies sont nécessaires au fonctionnement du site et ne peuvent
                    pas être désactivés. Ils sont généralement activés en réponse à des
                    actions que vous effectuez, comme la connexion ou le remplissage de formulaires.
                  </p>
                </div>
                <div className="p-4 bg-light rounded-lg">
                  <h3 className="font-heading font-bold text-dark mb-2">
                    Cookies analytiques
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Ces cookies nous permettent de mesurer l&apos;audience de notre site et
                    d&apos;analyser les comportements de navigation pour améliorer nos
                    services et votre expérience utilisateur.
                  </p>
                </div>
                <div className="p-4 bg-light rounded-lg">
                  <h3 className="font-heading font-bold text-dark mb-2">
                    Cookies de fonctionnalité
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Ces cookies permettent de mémoriser vos préférences et d&apos;offrir
                    des fonctionnalités améliorées et personnalisées.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                3. Gestion des cookies
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Vous pouvez à tout moment choisir de désactiver ces cookies. Votre navigateur
                peut également être paramétré pour vous signaler les cookies qui sont déposés
                dans votre terminal et vous demander de les accepter ou non. Vous pouvez
                accepter ou refuser les cookies au cas par cas ou bien les refuser
                systématiquement.
              </p>
              <p className="text-gray-500 leading-relaxed mt-4">
                Attention : la désactivation de certains cookies peut altérer votre
                expérience de navigation sur notre site.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                4. Durée de conservation
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Les cookies sont conservés pour une durée maximale de 13 mois après leur
                premier dépôt dans votre terminal. À l&apos;expiration de ce délai, votre
                consentement sera à nouveau requis.
              </p>
            </div>

            <div>
              <h2 className="font-heading font-bold text-2xl text-dark mb-4">
                5. Contact
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Pour toute question relative à notre politique de cookies, vous pouvez nous
                contacter à l&apos;adresse : contact@gam-sarl.cg.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
